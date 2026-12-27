import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { unzipSync } from 'fflate'
import { getLesson } from '../../src/content/index.ts'
import { test, expect, goto, button, slider, fit } from './fixtures.mjs'

// Keep a local classroom ZIP and its embedded photographs out of Playwright traces.
test.use({ trace: 'off' })
test('The extracted course runs from disk with no HTTP requests', async ({
  page,
  context,
  browserName,
  request,
}, info) => {
  test.setTimeout(150000)
  await page.setViewportSize({ width: 320, height: 740 })
  await goto(page, 'plan')
  await page.locator('.take-home summary').click()
  await expect(page.locator('.take-home a[download]')).toHaveAttribute('href', './epoch-offline.zip')
  await fit(page)
  await page.setViewportSize({ width: 1280, height: 920 })
  await expect(page.locator('footer a[download]')).toHaveAttribute('href', './epoch-offline.zip')
  const zip = await request.get('./epoch-offline.zip', { timeout: 60000 })
  expect(zip.ok()).toBe(true)
  const files = unzipSync(await zip.body())
  await zip.dispose()
  for (const name of [
    'course.css',
    'course.js',
    'reader.pdf',
    'workbook.pdf',
    'evidence.pdf',
    'evidence.html',
    'reading-list.md',
    'guides/sources.md',
    'atlas.pdf',
    'licenses.txt',
    'LICENSE.txt',
  ]) {
    expect(files['Epoch/' + name].length).toBeGreaterThan(500)
  }
  const guide = new TextDecoder().decode(files['Epoch/guides/sources.md'])
  expect(guide).toContain('../index.html#/sources')
  expect(guide).toContain('../evidence.html#census')
  const allReadings = new TextDecoder().decode(files['Epoch/reading-list.md'])
  expect(allReadings).toContain('Richter et al.')
  expect(allReadings).toContain('Lawrence Berkeley National Laboratory')
  for (const [name, bytes] of Object.entries(files)) {
    expect(name).toMatch(/^Epoch\/[A-Za-z0-9_. -]+(\/[A-Za-z0-9_. -]+)?$/)
    expect(name).not.toContain('..')
    const file = info.outputPath(name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, bytes)
  }
  const entry = pathToFileURL(info.outputPath('Epoch/index.html')).href
  await page.goto('about:blank')
  await context.setOffline(true)
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  const external = []
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) external.push(req.url())
  })
  const visit = (path) => page.goto(entry + '#/' + path)
  await visit('')
  await expect(page.locator('.era-card')).toHaveCount(8)
  const home = await page.locator('html').getAttribute('data-course-home')
  expect(home).toMatch(/^https:\/\//)
  await expect(page.locator('footer a[download]')).toHaveCount(0)
  await page.locator('footer a[href="./reader.html"]').click()
  await page.locator('a[href="./index.html#/"]').click()
  await expect(page.locator('.era-card')).toHaveCount(8)
  await visit('lesson/aqueduct')
  await expect(page.locator('h1')).toHaveText('How water crossed a valley')
  await button(page, 'Copy link').click()
  await expect(page.getByLabel('Page link')).toHaveValue(home + '#/lesson/aqueduct')
  await button(page, /^Bookmark ·/).click()
  await visit('library/saved')
  await expect(page.locator('.lesson-row')).toHaveCount(1)
  await visit('sources/saved')
  await expect(page.locator('.work-list li')).toHaveCount(getLesson('aqueduct').sources.length)
  await button(page, /^Copy reference for/)
    .first()
    .click()
  await expect(page.getByLabel('Select and copy this reference')).toHaveValue(/https:\/\/pontdugard.fr/)
  await visit('plan')
  await expect(page.locator('.route')).toContainText('using the offline course')
  await visit('week/1')
  await button(page, 'Evidence exercise').click()
  await page.locator('.decision button').nth(1).click()
  await expect(page.locator('.decision-result')).toContainText('The order of the layers')
  await page.locator('.evidence-note summary').click()
  await page.locator('.evidence-note a[href="./evidence.html#reading-traces"]').click()
  await expect(page.locator('#reading-traces')).toContainText('Observation.')
  await page.locator('#reading-traces a[href="./index.html#/week/1"]').click()
  await expect(page.locator('.workbook h1')).toHaveText('How to read a stone')
  await visit('week/144')
  await expect(page.locator('.work-steps')).toContainText('Revise the project')
  await visit('timeline/aqueduct')
  await expect(page.locator('.globe svg > path').first()).toHaveAttribute('d', /^M/)
  await visit('lab/empires')
  await expect(page.locator('.survey')).toContainText('4.8 cm')
  const webgl = await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))
  if (webgl || browserName === 'chromium') {
    await expect(page.locator('canvas')).toBeVisible()
    await button(page, 'Rotate right').click()
  } else {
    await expect(page.locator('.stone')).toContainText('WebGL is unavailable')
  }
  await slider(page, 'Total fall').press('End')
  await expect(page.locator('.survey')).toContainText('12 cm')
  await visit('media')
  await page.locator('.film-grid button').first().click()
  const video = page.locator('dialog video')
  await video.evaluate(async (v) => {
    v.muted = true
    await v.play()
  })
  await expect.poll(() => video.evaluate((v) => v.currentTime)).toBeGreaterThan(0)
  const captions = button(page, 'English captions')
  if ((await captions.getAttribute('aria-pressed')) !== 'true') await captions.click()
  await expect.poll(() => video.evaluate((v) => v.textTracks[0]?.cues?.length || 0)).toBeGreaterThan(2)
  await page.keyboard.press('Escape')
  const audio = page.locator('.audio-box audio').first()
  await audio.evaluate(async (a) => {
    a.muted = true
    await a.play()
    a.pause()
  })
  await expect.poll(() => audio.evaluate((a) => a.duration)).toBeGreaterThan(10)
  await visit('archive/photograph')
  await expect
    .poll(() => page.locator('.view-window img').evaluate((img) => img.naturalWidth))
    .toBeGreaterThan(500)
  await page.locator('a[href="./atlas.html#photograph"]').click()
  await expect(page.locator('#photograph figure img')).toHaveCount(2)
  await page.locator('#photograph a[href="./index.html#/archive/photograph"]').click()
  await expect(page.locator('h1')).toHaveText('Two views of Nipomo')
  expect(external).toEqual([])
})

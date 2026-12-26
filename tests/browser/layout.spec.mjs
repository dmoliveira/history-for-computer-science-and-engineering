import { test, expect, goto, fit } from './fixtures.mjs'
import { eras, lessons } from '../../src/content/index.ts'
import AxeBuilder from '@axe-core/playwright'

const primary = [
  '',
  'lessons',
  'era/origins',
  'lesson/aqueduct',
  'timeline',
  'labs',
  'archive',
  'archive/photograph',
  'archive/clay-accounts',
  'plan',
  'project/empires',
  'week/1',
  'week/46',
  'week/143',
  'week/144',
  'review',
  'media',
  'library',
  'glossary',
  'community',
]
const labPages = eras.map((era) => 'lab/' + era.id)
test('Primary pages and every experiment fit a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  for (const route of [...primary, ...labPages]) {
    await goto(page, route)
    await expect(page.locator('main h1')).toHaveCount(1)
    if (labPages.includes(route)) await expect(page.locator('.controls')).toBeVisible()
    await fit(page)
  }
})
test('Every lesson has the correct heading, check, reading links and bookmark control', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const lesson of lessons) {
    await goto(page, 'lesson/' + lesson.id)
    await expect(page.locator('h1')).toHaveText(lesson.title)
    await expect(page.locator('.locate')).toHaveAttribute('href', '#/timeline/' + lesson.id)
    await expect(page.locator('.locate .locator path').first()).toHaveAttribute('d', /^M/)
    await expect(page.locator('.quiz h3')).toHaveText(lesson.question)
    await expect(page.locator('.sources a')).toHaveCount(lesson.sources.length)
    await expect(page.locator('button[title=Bookmark]')).toHaveCount(1)
    await fit(page)
  }
})
test('Accessibility scan of primary pages and labs', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'One automated accessibility pass per build')
  test.setTimeout(120000)
  const failures = []
  for (const route of [...primary, ...labPages]) {
    await goto(page, route)
    await expect(page.locator('main h1')).toHaveCount(1)
    if (labPages.includes(route)) await expect(page.locator('.controls')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const { violations } = await new AxeBuilder({ page }).analyze()
    for (const v of violations)
      failures.push([route, v.id, v.nodes[0].target, v.nodes[0].failureSummary])
  }
  expect(failures).toEqual([])
})

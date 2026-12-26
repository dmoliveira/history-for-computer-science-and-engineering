import { test, expect, button, goto, fit } from './fixtures.mjs'
import { exhibits, archivePath, archiveImage } from '../../src/content/archive.ts'

test('All collection records have a photograph, guided detail and route back to class', async ({
  page,
}) => {
  test.setTimeout(120000)
  await page.setViewportSize({ width: 320, height: 740 })
  await goto(page, 'archive')
  await expect(page.locator('.artefacts>a')).toHaveCount(8)
  for (const item of exhibits) {
    await goto(page, archivePath(item).slice(2))
    await expect(page.locator('h1')).toHaveText(item.title)
    await expect(page.locator('figcaption a')).toHaveAttribute('href', item.catalogue)
    await expect(page.locator('.archive-inquiry a').first()).toHaveAttribute(
      'href',
      '#/lesson/' + item.lesson,
    )
    const photo = page.locator('.view-window img')
    await expect(photo).toHaveAttribute('src', archiveImage(item.images[0]))
    await expect
      .poll(() => photo.evaluate((img) => img.complete && img.naturalWidth))
      .toBe(item.images[0].width)
    await expect(page.locator('output')).toHaveText('100%')
    const focus = page.locator('.detail-list button')
    for (const [i, detail] of item.details.entries()) {
      await focus.nth(i).click()
      await expect(page.locator('.inspection h3')).toHaveText(detail.question)
      await expect(page.locator('.inspection p')).toBeHidden()
      await page.locator('.inspection summary').click()
      await expect(page.locator('.inspection p')).toHaveText(detail.reading)
      await expect(photo).toHaveAttribute('alt', item.images[detail.image ?? 0].alt)
      await expect(page.locator('output')).toHaveText(Math.round(detail.focus[2] * 100) + '%')
    }
    await fit(page)
  }
})

test('Zoom, pan and reset work with the keyboard, buttons and a mouse', async ({ page }) => {
  await goto(page, 'lesson/clay-accounts')
  await page.locator('.archive-jump').click()
  await expect(page).toHaveURL(/#\/archive\/clay-accounts$/)
  const viewer = page.locator('.view-window'),
    photograph = viewer.locator('img')
  await expect(photograph).toBeVisible()
  await viewer.press('+')
  await viewer.press('+')
  await expect(page.locator('output')).toHaveText('225%')
  const getY = () => photograph.evaluate((img) => parseFloat(img.style.top))
  const y = await getY()
  await viewer.press('ArrowDown')
  await expect.poll(getY).toBeLessThan(y)
  await button(page, 'Fit whole image').click()
  await expect(page.locator('output')).toHaveText('100%')
  await expect(button(page, 'Zoom out')).toBeDisabled()
  await button(page, 'Zoom in').click()
  const rect = await viewer.boundingBox()
  const x = rect.x + rect.width / 2
  const centre = rect.y + rect.height / 2
  const pre = await getY()
  await page.mouse.move(x, centre)
  await page.mouse.down()
  await page.mouse.move(x, centre + 57, { steps: 4 })
  await page.mouse.up()
  await expect.poll(getY).toBeGreaterThan(pre + 50)
  await viewer.press('0')
  await expect(page.locator('output')).toHaveText('100%')
})

test('A student can compare Lange’s exposures, keep a source note and retrieve it from My learning', async ({
  page,
}) => {
  await goto(page)
  await expect(button(page, 'Search')).toBeVisible()
  await page.keyboard.press('/')
  await page.getByRole('searchbox').fill('two views of nipomo')
  await page.getByRole('searchbox').press('Enter')
  await expect(page).toHaveURL(/#\/archive\/photograph$/)
  await button(page, 'Wide view').click()
  await expect(page.locator('.view-window img')).toHaveAttribute('src', './archive/shelter.webp')
  await expect
    .poll(() => page.locator('.view-window img').evaluate((img) => img.naturalWidth))
    .toBe(1024)
  await page.locator('.detail-list button').first().click()
  await expect(button(page, 'Close view')).toHaveAttribute('aria-pressed', 'true')
  const text = 'I can see the ropes in the wider photograph.'
  await page.getByLabel('Your observations').fill(text)
  await goto(page, 'library/notes')
  await expect(page.locator('.notecard')).toContainText(text)
  await page.locator('.notecard').click()
  await expect(page.getByLabel('Your observations')).toHaveValue(text)
  await goto(page, 'archive')
  await expect(page.locator('.artefacts a').nth(6)).toContainText('Notes saved')
})

import { test, expect, goto, button } from './fixtures.mjs'
import { fresh, storageKey } from '../../src/progress.ts'

test('Edits in a second tab survive delayed storage events and a reload', async ({ page, context }) => {
  // Model a background tab whose notifications have been delayed.
  await page.addInitScript((key) => {
    window.delayedEvents = 0
    window.addEventListener(
      'storage',
      (event) => {
        if (event.key === key) {
          window.delayedEvents++
          event.stopImmediatePropagation()
        }
      },
      true,
    )
  }, storageKey)
  await goto(page, 'lesson/reading-traces')
  const note = page.getByLabel('Your response')
  await note.fill('Look for a refit.')
  const other = await context.newPage()
  try {
    await goto(other, 'lesson/aqueduct')
    await button(other, /^Bookmark ·/).click()
    await other.getByLabel('Your response').fill('Check the local grade.')
    await expect.poll(() => page.evaluate(() => window.delayedEvents)).toBeGreaterThan(0)
    await note.fill('Check for scars and refit.')
    await goto(other, 'library/notes')
    await expect(other.locator('.notecard')).toHaveCount(2)
    await expect(other.locator('.notecard').filter({ hasText: 'scars and refit' })).toHaveCount(1)
    await expect(other.locator('.notecard').filter({ hasText: 'local grade' })).toHaveCount(1)
    await page.reload()
    await goto(page, 'library/saved')
    await expect(page.locator('.lesson-row')).toContainText('How water crossed a valley')
  } finally {
    await other.close()
  }
})

test('An unreadable record can be saved for recovery before a confirmed replacement', async ({
  page,
}) => {
  const original = '{"version":2,"notes":{"web":"Incomplete'
  await goto(page)
  await page.evaluate(([key, data]) => localStorage.setItem(key, data), [storageKey, original])
  await page.reload()
  await expect(page.getByRole('alert')).toContainText('unreadable')
  await goto(page, 'lesson/web')
  await page.getByLabel('Your response').fill('Temporary')
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), storageKey)).toBe(original)
  await goto(page, 'library')
  const waiting = page.waitForEvent('download')
  await button(page, 'Download original data').click()
  const file = await waiting
  const stream = await file.createReadStream()
  let copy = ''
  for await (const chunk of stream) copy += chunk.toString()
  expect(copy).toBe(original)
  await page.getByLabel('Import backup').setInputFiles({
    name: 'record.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...fresh(), notes: { web: 'Restored note' } })),
  })
  await expect(page.getByRole('dialog')).toContainText('unreadable')
  await button(page, 'Replace my records').click()
  await page.reload()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await goto(page, 'library/notes')
  await expect(page.locator('.notecard')).toContainText('Restored note')
})

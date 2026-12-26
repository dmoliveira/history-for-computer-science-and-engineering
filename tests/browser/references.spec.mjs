import { readFileSync } from 'node:fs'
import { test, expect, goto, button, fit } from './fixtures.mjs'
import { getLesson, lessons } from '../../src/content/index.ts'
import { findWorks, readingList, reference } from '../../src/content/references.ts'

test('Follow a note from either paragraph, return by keyboard and copy a reference', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value) => {
          window.copied = value
        },
      },
    }),
  )
  const l = getLesson('evaluation')
  await goto(page, 'lesson/' + l.id)
  const source = l.sources[0]
  const list = page.locator('.reading-list li')
  await expect(list).toHaveCount(l.sources.length)
  for (const n of [1, 2]) {
    const marker = page.locator('.prose .cite-link[aria-controls="ref-0"]').nth(n - 1)
    await marker.press('Enter')
    await expect(list.first()).toBeFocused()
    await expect(list.first().locator('a')).toHaveAttribute('href', source.url)
    await expect(list.first().locator('.ref-note')).toHaveText(source.note)
    await button(page, 'Back to paragraph ' + n + ', source 1').press('Enter')
    await expect(marker).toBeFocused()
    await expect(page).toHaveURL(/#\/lesson\/evaluation$/)
  }
  await button(page, 'Copy reference for ' + source.name).click()
  await expect.poll(() => page.evaluate(() => window.copied)).toBe(reference(source))
  await page.getByRole('link', { name: 'Reading list for this lesson' }).click()
  await expect(page).toHaveURL(/#\/sources\/evaluation$/)
  await expect(page.locator('.work-list li')).toHaveCount(l.sources.length)
  await expect(page.locator('.work-list li').first()).toContainText(source.note)
  await page.getByRole('link', { name: 'Browse all sources' }).click()
  await expect(page.locator('h1')).toHaveText('Source library')
  await page.keyboard.press('/')
  const search = page.getByRole('dialog').getByRole('searchbox')
  await search.fill('Moore cramming')
  await search.press('Enter')
  await expect(page).toHaveURL(/#\/lesson\/chips$/)
})

async function download(page) {
  const saved = page.waitForEvent('download')
  await button(page, 'Download list · Markdown').click()
  const file = await saved
  expect(file.suggestedFilename()).toMatch(/^epoch-.+sources\.md$/)
  return readFileSync(await file.path(), 'utf8')
}

test('The catalogue filters by era, evidence type, query and bookmarks, and exports all matches', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await goto(page, 'sources')
  const items = page.locator('.work-list li')
  const status = page.locator('.ref-results [role=status]')
  await expect(items).toHaveCount(12)
  await page.locator('.cite-guide summary').click()
  await expect(page.locator('.cite-guide dt')).toHaveCount(7)
  await expect(page.locator('.cite-guide a[href="#/lesson/census"]')).toBeVisible()
  await expect(page.locator('.cite-guide a[href="./evidence.html#census"]')).toBeVisible()
  await fit(page)
  await page.locator('.cite-guide summary').click()
  await button(page, 'Next').click()
  await expect(page.locator('.ref-results')).toBeFocused()
  await expect(status).toContainText('Showing 13–24')
  expect(await download(page)).toBe(readingList(findWorks(lessons)))
  await page.getByLabel('Filter by era').selectOption('0')
  await page.getByLabel('Filter by source type').selectOption('Research')
  await page.getByLabel('Search sources').fill('Jebel')
  await expect(items).toHaveCount(1)
  await expect(items.first()).toContainText('Richter')
  await button(page, 'Bookmarked lessons only').click()
  await expect(status).toContainText('0 sources')
  await expect(button(page, 'Download list · Markdown')).toBeDisabled()
  await expect(page.locator('.empty')).toContainText('Bookmark a lesson')
  await button(page, 'Clear filters').click()
  await expect(status).toContainText('Showing 1–12')
  await goto(page, 'lesson/uruk')
  await button(page, /^Bookmark ·/).click()
  await page.getByLabel('Your response').fill('Private field notes')
  await goto(page, 'library/saved')
  await page.getByRole('link', { name: 'Reading list for bookmarks' }).click()
  await expect(button(page, 'Bookmarked lessons only')).toHaveAttribute('aria-pressed', 'true')
  await expect(items).toHaveCount(getLesson('uruk').sources.length)
  const list = await download(page)
  expect(list).toBe(readingList(findWorks(lessons, { only: ['uruk'] })))
  expect(list).not.toContain('Private field notes')
  await fit(page)
})

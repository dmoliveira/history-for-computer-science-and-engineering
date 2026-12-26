import { test, expect, button, fit, goto } from './fixtures.mjs'
import { tracks, getTrack, studyPath } from '../../src/content/tracks.ts'
import { getLesson } from '../../src/content/index.ts'
test('Learners can share a themed or level route and keep it through the last study', async ({
  page,
}) => {
  test.setTimeout(120000)
  await page.setViewportSize({ width: 360, height: 780 })
  for (const t of tracks) {
    await goto(page, 'plan/' + t.id)
    await expect(page.locator('.route h2')).toHaveText(t.name)
    await expect(page.locator('.lesson-row')).toHaveCount(t.ids.length)
    await expect(page.locator('.route-summary a')).toHaveAttribute(
      'href',
      '#/' + studyPath(t.ids[0], t.id),
    )
    await page.locator('.route-summary a').click()
    await expect(page.locator('.crumbs')).toContainText(t.name)
    await page.getByRole('link', { name: 'Next in route' }).click()
    await expect(page.locator('h1')).toHaveText(getLesson(t.ids[1]).title)
    await expect(page.locator('.split-links a').first()).toHaveAttribute(
      'href',
      '#/' + studyPath(t.ids[0], t.id),
    )
    await fit(page)
    await goto(page, studyPath(t.ids.at(-1), t.id))
    await page.getByRole('link', { name: 'Return to route' }).click()
    await expect(page.locator('.route h2')).toHaveText(t.name)
  }
})
test('My learning and the home page resume a route, even across eras and after reload', async ({
  page,
}) => {
  const core = getTrack('core')
  await goto(page, 'lessons')
  await page.getByLabel('Level', { exact: true }).selectOption('Core')
  await page.locator('.lesson-row').nth(4).locator('.row-title').click()
  await expect(page.locator('.crumbs')).toContainText('Lesson 5 of 40')
  await button(page, 'Mark complete').click()
  await goto(page, 'library')
  await page.reload()
  const next = '#/' + studyPath(core.ids[5], core.id)
  await expect(page.locator('.return-strip a').first()).toHaveAttribute('href', next)
  await goto(page)
  await expect(page.getByRole('link', { name: 'Continue learning' })).toHaveAttribute('href', next)
  await goto(page, 'lesson/aqueduct')
  await expect(page.locator('.crumbs')).toContainText('Classical empires')
  await goto(page, 'library')
  await expect(page.locator('.return-strip a').first()).toHaveAttribute('href', '#/lesson/aqueduct')
})

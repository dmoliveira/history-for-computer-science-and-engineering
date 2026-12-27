import { readFileSync } from 'node:fs'
import { test, expect, goto, button, fit } from './fixtures.mjs'
import { lessons, eras, repo, donate } from '../../src/content/index.ts'

test('A new learner can inspect the cover, search by keyboard and filter lessons', async ({ page }) => {
  await goto(page)
  await expect(page.locator('.era-card')).toHaveCount(8)
  await button(page, 'Explore the water channel').click()
  await expect(page.locator('.map-note a')).toHaveAttribute('href', '#/lab/empires')
  await page.keyboard.press('Escape')
  await expect(page.locator('.map-note')).toHaveCount(0)
  await page.keyboard.press('/')
  const search = page.getByRole('searchbox')
  await expect(search).toBeFocused()
  await search.fill('how water crossed')
  await search.press('Enter')
  await expect(page).toHaveURL(/#\/lesson\/aqueduct$/)
  await expect(page.locator('h1')).toHaveText('How water crossed a valley')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.keyboard.press('/')
  await search.fill('Two records of one alarm')
  await search.press('Enter')
  await expect(page).toHaveURL(/#\/week\/138$/)
  await expect(page.locator('#case-study')).toHaveText('Two records of one alarm')
  await goto(page, 'lessons')
  await expect(page.locator('.lesson-row')).toHaveCount(64)
  await page.getByLabel('Level', { exact: true }).selectOption('Advanced')
  await expect(page.locator('.lesson-row')).toHaveCount(24)
  await page.getByLabel('Level', { exact: true }).selectOption('Core')
  await expect(page.locator('.lesson-row')).toHaveCount(40)
  await page.getByLabel('Search all lessons').fill('wont-match-zz')
  await expect(page.getByText('No lessons match', { exact: false })).toBeVisible()
  await page.getByLabel('Search all lessons').fill('East Africa')
  await expect(page.locator('.results')).toContainText(lessons[0].title)
  await page.getByLabel('Level', { exact: true }).selectOption('All levels')
  await page.getByLabel('Search all lessons').fill('catalhoyuk research')
  await expect(page.locator('.results')).toContainText(lessons[6].title)
  await goto(page, 'glossary')
  await expect(page.locator('dt').first()).toBeVisible()
  const term = await page.locator('dt').first().innerText()
  await page.getByLabel('Find a term').fill(term)
  await expect(page.locator('dt').first()).toHaveText(term)
})

test('A response and a bookmark persist, a missed check returns and the review advances', async ({
  page,
}) => {
  await goto(page)
  await page.getByRole('link', { name: 'Start learning' }).click()
  await expect(page.locator('h1')).toHaveText(lessons[0].title)
  await button(page, /^Bookmark ·/).click()
  await page.getByLabel('Your response').fill('Refit the flake to test the claim.')
  await page.locator('summary').filter({ hasText: 'worked answer' }).click()
  await expect(page.locator('details.example p').first()).toContainText(lessons[0].sample)
  await page.locator('.quiz button').nth(0).click()
  await expect(page.locator('.feedback')).toContainText('Try a different')
  await expect(page.locator('.feedback')).toContainText(lessons[0].hints[0])
  await expect(page.locator('.feedback p')).toBeHidden()
  await page.locator('.feedback summary').click()
  await expect(page.locator('.feedback p')).toHaveText(lessons[0].reason)
  await button(page, 'Try again').click()
  await page.locator('.quiz button').nth(0).click()
  await expect(page.locator('.feedback')).toContainText(lessons[0].hints[1])
  await button(page, 'Mark complete').click()
  await page.reload()
  await expect(button(page, 'Completed · undo')).toBeVisible()
  await expect(page.getByLabel('Your response')).toHaveValue('Refit the flake to test the claim.')
  await expect(button(page, /^Remove bookmark ·/)).toHaveAttribute('aria-pressed', 'true')
  await page.locator('header .top-save').click()
  await expect(page.locator('.lesson-row')).toHaveCount(1)
  await expect(page.locator('.stats')).toContainText('1 / 64')
  await expect(page.locator('.return-strip')).toContainText(lessons[1].title)
  await page.getByRole('link', { name: 'Review queue', exact: true }).click()
  await expect(page.getByText('Question 1 of 1')).toBeVisible()
  await page.locator('.quiz button').filter({ hasText: lessons[0].options[lessons[0].answer] }).click()
  await expect(page.locator('.feedback')).toContainText('Next review')
  await button(page, 'Finish session').click()
  await expect(page.locator('h1')).toHaveText('Session complete')
  await expect(button(page, 'Practise all 1 again')).toBeVisible()
  await goto(page, 'library/notes')
  await expect(page.locator('.notecard')).toContainText('Refit the flake')
})

test('Export, reject a corrupt file, cancel a reset, clear, and restore a project notebook', async ({
  page,
}) => {
  await goto(page, 'project/digital')
  await page.getByRole('checkbox').first().check()
  await page.getByLabel('Project notebook').fill('Draft <b>literal markup</b> · 水')
  await goto(page, 'week/143')
  await page.locator('.decision button').nth(1).click()
  await goto(page, 'library/notes')
  await expect(page.locator('.notecard')).toHaveCount(1)
  const download = async (name) => {
    const waiting = page.waitForEvent('download')
    await button(page, name).click()
    const file = await waiting
    return readFileSync(await file.path(), 'utf8')
  }
  const record = await download('Export backup')
  expect(JSON.parse(record).tasks).toEqual(['digital-0'])
  expect(JSON.parse(record).choices).toEqual({ 'build-digital': 1 })
  expect(await download('Download notes')).toContain('Draft <b>literal markup</b> · 水')
  const upload = (content) =>
    page.getByLabel('Import backup').setInputFiles({
      name: 'progress.json',
      mimeType: 'application/json',
      buffer: Buffer.from(content),
    })
  await upload('{"version":"x"}')
  await expect(page.getByRole('alert')).toContainText('valid Epoch backup')
  await button(page, 'Clear data').click()
  await button(page, 'Cancel').click()
  await expect(page.locator('.notecard')).toHaveCount(1)
  await button(page, 'Clear data').click()
  await button(page, 'Clear all data').click()
  await expect(page.locator('.notecard')).toHaveCount(0)
  await upload(record)
  await expect(page.getByRole('dialog')).toContainText('Restore this backup')
  await button(page, 'Replace my records').click()
  await expect(page.locator('.notecard')).toContainText('<b>literal markup</b>')
  await expect(page.locator('.notecard b')).toHaveCount(0)
  await expect(page.locator('.activity-links')).toContainText('1 / 144 attempted')
  await page.locator('.notecard').click()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
})

test('Storage-disabled readers get a visible warning and a usable session', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('Storage disabled')
      },
    })
  })
  await goto(page, 'lesson/web')
  await expect(page.getByRole('alert')).toContainText('temporary')
  await button(page, 'Mark complete').click()
  await goto(page, 'library')
  await expect(page.locator('.stats')).toContainText('1 / 64')
  await expect(button(page, 'Export backup')).toBeEnabled()
})

test('Each era, thematic path and public discussion destination can be reached', async ({ page }) => {
  await goto(page, 'plan')
  await expect(page.locator('.term')).toHaveCount(8)
  for (const [i, num] of [8, 15, 15, 15].entries()) {
    await page
      .locator('.path-cards a')
      .nth(i + 1)
      .click()
    await expect(page.locator('.lesson-row')).toHaveCount(num)
  }
  for (const e of eras) {
    await goto(page, 'era/' + e.id)
    await expect(page.locator('h1')).toHaveText(e.title)
    await expect(page.locator('.lesson-row')).toHaveCount(8)
    await expect(page.locator('.side a[href="#/project/' + e.id + '"]')).toBeVisible()
  }
  await goto(page, 'community')
  const urls = await page.locator('.rooms a').evaluateAll((list) => list.map((a) => a.href))
  expect(urls).toEqual(
    ['q-a', 'show-and-tell', 'ideas', 'general'].map((c) => repo + '/discussions/categories/' + c),
  )
  await expect(page.locator('.support')).toHaveAttribute('href', donate)
  await goto(page, 'not-a-page')
  await expect(page.locator('h1')).toHaveText('Page not found')
  await page.getByText('Explore all eras').click()
  await expect(page.locator('.era-card')).toHaveCount(8)
})

test('Navigation and the reader work on a narrow screen and with JavaScript disabled', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await goto(page)
  await button(page, 'Open navigation').click()
  await page.locator('.mobile-nav').getByText('All lessons').click()
  await expect(page.locator('.mobile-nav')).toHaveCount(0)
  await page.locator('.lesson-row').first().getByText(lessons[0].title).click()
  await expect(page.locator('h1')).toHaveText(lessons[0].title)
  await fit(page)
  const offline = await browser.newPage({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 360, height: 780 },
  })
  try {
    await goto(offline)
    await expect(offline.locator('noscript a[href="./evidence.html"]')).toBeVisible()
    await expect(offline.locator('noscript a[href="./reading-list.md"][download]')).toBeVisible()
    await offline.locator('noscript a[href="./reader.html"]').click()
    await expect(offline.locator('article')).toHaveCount(64)
    await expect(offline.locator('section')).toHaveCount(8)
    const practice = offline.locator('#practice-aqueduct')
    const exercise = lessons.find((l) => l.id === 'aqueduct').workshop
    await practice.getByText('Compare your answer', { exact: true }).click()
    await expect(practice.locator('details strong')).toBeVisible()
    await practice.getByText('See a hint', { exact: true }).click()
    await expect(practice.locator('details').getByText(exercise.hint)).toBeVisible()
    await practice.getByText('Show the solution', { exact: true }).click()
    await expect(practice.locator('details').getByText(exercise.solution)).toBeVisible()
    await fit(offline)
  } finally {
    await offline.close()
  }
})

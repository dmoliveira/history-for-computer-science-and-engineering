import { evidence } from '../../src/content/evidence.ts'
import { getLesson, lessons } from '../../src/content/index.ts'
import { projectGuide } from '../../src/content/projects.ts'
import { fieldwork } from '../../src/content/fieldwork.ts'
import { test, expect, goto, button, fit } from './fixtures.mjs'
import { weeks, weekHref } from '../../src/content/schedule.ts'

test('An investigation carries into a comparison and resumes from My learning', async ({ page }) => {
  await goto(page, 'plan')
  await expect(page.locator('.week-entry')).toHaveCount(144)
  await page.getByRole('link', { name: 'Start workbook' }).click()
  await expect(page.locator('.workbook h1')).toHaveText(weeks[0].title)
  await expect(page.locator('.work-steps section')).toHaveCount(3)
  const lesson = weeks[0].lesson
  const [paragraph, title] = Object.entries(lesson.headings)[0]
  await button(page, title).press('Enter')
  await expect(page.locator('#passage-' + paragraph)).toBeFocused()
  await button(page, 'Investigate').press('Enter')
  await expect(page.locator('#investigation')).toBeFocused()
  const problem = page.locator('.exercise')
  await expect(problem.getByText(lesson.workshop.solution)).toBeHidden()
  await problem.locator('summary').first().click()
  await expect(problem.getByText(lesson.workshop.hint)).toBeVisible()
  await problem.locator('summary').last().click()
  await expect(problem.getByText(lesson.workshop.solution)).toBeVisible()
  await button(page, 'Notebook').press('Enter')
  await expect(page.locator('#week-notebook')).toBeFocused()
  await page.getByLabel('Course week 1 notebook').fill('Catalogue description. Check the scale.')
  await button(page, 'Mark week complete').click()
  await page.getByRole('link', { name: 'Next week', exact: true }).click()
  await expect(page.locator('.compare-pair a')).toHaveCount(2)
  await page.locator('.earlier summary').click()
  await expect(page.locator('.earlier p')).toHaveText('Catalogue description. Check the scale.')
  await page.locator('.comparison-sample summary').click()
  await expect(page.locator('.comparison-sample p')).toHaveText(lesson.returnVisit.example)
  await page.getByLabel('Course week 2 notebook').fill('The crop hides the scale.')
  await goto(page, 'library/notes')
  await expect(page.locator('.notecard')).toHaveCount(2)
  await expect(page.locator('.activity-links')).toContainText('1 / 144 weeks')
  await page.locator('.activity-links a').first().click()
  await expect(page).toHaveURL(/#\/week\/2$/)
  await page.reload()
  await expect(page.getByLabel('Course week 2 notebook')).toHaveValue('The crop hides the scale.')
  await page.getByLabel('Jump to a study week').selectOption('144')
  await expect(page.locator('.work-steps')).toContainText('Revise the project')
  await page.locator('.project-sample summary').click()
  await expect(page.locator('.project-sample p')).toHaveText(projectGuide(7).revision)
  await expect(page.locator('.week-dots [aria-current]')).toHaveText('18')
  await page.getByRole('link', { name: 'Previous week' }).click()
  await expect(page.locator('.work-steps')).toContainText('Make a first version')
  await page.locator('.project-sample summary').click()
  await expect(page.locator('.project-sample p')).toHaveText(projectGuide(7).draft)
  await goto(page, 'plan')
  await expect(page.getByRole('link', { name: 'Resume workbook' })).toHaveAttribute(
    'href',
    weekHref(weeks[142]),
  )
})

test('A lab has distinct completion and a matching lesson workbook', async ({ page }) => {
  await goto(page, 'lab/empires')
  await button(page, 'Mark lab complete').click()
  await goto(page, 'library')
  await expect(page.locator('.activity-links')).toContainText('1 / 8 finished')
  await expect(page.locator('.stats')).toContainText('0 / 64')
  await goto(page, 'lesson/aqueduct')
  await page.locator('.field-link').click()
  await expect(page).toHaveURL(/#\/week\/45$/)
  await expect(page.getByLabel('Jump to a study week')).toHaveValue('45')
  await goto(page, 'week/46')
  await expect(page.locator('.work-steps a[href="#/lab/empires"]')).toBeVisible()
  await goto(page, 'lab/empires')
  await expect(button(page, 'Lab completed · undo')).toHaveAttribute('aria-pressed', 'true')
})

test('All 144 sessions and their printable pages have stable destinations', async ({ page }) => {
  test.setTimeout(120000)
  await page.setViewportSize({ width: 360, height: 780 })
  for (const w of weeks) {
    await goto(page, 'week/' + w.number)
    await expect(page.locator('.workbook h1')).toHaveText(w.title)
    await expect(page.locator('.week-dots [aria-current]')).toHaveAttribute('href', weekHref(w))
    await expect(page.locator('textarea')).toHaveId('note-' + w.key)
    if (w.phase === 'field') {
      await expect(page.locator('.prose .passage')).toHaveText(Object.values(w.lesson.headings))
      await expect(page.locator('.exercise h3')).toHaveText(w.lesson.workshop.title)
      const [numbers, observation, interpretation, limit] = evidence[w.lesson.id]
      const card = page.locator('.evidence-note')
      const text = await card.textContent()
      expect(text).toContain(observation)
      expect(text).toContain(interpretation)
      expect(text).toContain(limit)
      expect(
        await card.locator('.note-works a').evaluateAll((links) => links.map((a) => a.href)),
      ).toEqual(numbers.map((n) => w.lesson.sources[n - 1].url))
      if ([1, 91, 143].includes(w.number)) {
        await card.locator('summary').click()
        await expect(card.locator('p').first()).toBeVisible()
      }
    }
    if (w.phase === 'connect') {
      const visit = w.lesson.returnVisit
      const pair = getLesson(fieldwork[w.lesson.id][1])
      const sources = [w.lesson, pair].map((l, i) => l.sources[visit.notes[i].source - 1].url)
      await expect(page.locator('.compare-pair a')).toHaveCount(2)
      expect(
        await page.locator('.case-reading a').evaluateAll((links) => links.map((a) => a.href)),
      ).toEqual(sources)
      await expect(page.locator('.case-task')).toHaveText(visit.task)
    }
    if (!w.lesson) {
      const guide = projectGuide(w.era)
      await expect(page.locator('#project-case h3')).toHaveText(guide.title)
      await expect(page.locator('.project-sample p')).toHaveText(
        w.phase === 'build' ? guide.draft : guide.revision,
      )
    }
    await fit(page)
  }
  await page.goto('./workbook.html')
  await expect(page.locator('section.worksheet')).toHaveCount(72)
  await expect(page.locator('h3[id^=week-]')).toHaveCount(144)
  await expect(page.locator('.second-week')).toHaveCount(72)
  await expect(page.locator('a[href^="./reader.html#practice-"]')).toHaveCount(64)
  await expect(page.locator('#week-144')).toContainText('Review and revise')
  await fit(page)
  await page.goto('./reader.html')
  await expect(page.locator('img')).toHaveCount(9)
  await fit(page)
})

test('All paper references work without scripts and each reader marker targets the right item', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  const notes = lessons.flatMap((l) => l.sources.map((r) => r.note))
  const citations = lessons.flatMap((l) =>
    l.story.flatMap((_, i) =>
      l.sources.flatMap((s, j) => (s.supports?.includes(i + 1) ? ['#ref-' + l.id + '-' + (j + 1)] : [])),
    ),
  )
  try {
    await page.goto('./reader.html')
    expect(await page.locator('article .ref-note').allTextContents()).toEqual(notes)
    expect(
      await page
        .locator('article sup a')
        .evaluateAll((links) => links.map((a) => a.getAttribute('href'))),
    ).toEqual(citations)
    expect(
      await page
        .locator('article sup a')
        .evaluateAll((links) =>
          links.every((a) => a.closest('article').contains(document.querySelector(a.hash))),
        ),
    ).toBe(true)
    await page.locator('#chips sup a').last().click()
    await expect(page).toHaveURL(/reader\.html#ref-chips-3$/)
    await expect(page.locator('li:target')).toContainText('Costs and curves')
    await page.goto('./evidence.html')
    await expect(page.locator('article.pair')).toHaveCount(32)
    expect(await page.locator('.note').evaluateAll((items) => items.map((a) => a.id))).toEqual(
      lessons.map((l) => l.id),
    )
    await expect(page.locator('#census')).toContainText('B = 3')
    await page.locator('#census a[href*=workbook]').click()
    await expect(page).toHaveURL(/workbook.html#week-119$/)
    await page.goto('./workbook.html')
    expect(await page.locator('.worksheet .ref-note').allTextContents()).toEqual(notes)
    await page.locator('a[href="./reader.html#practice-census"]').click()
    await expect(page).toHaveURL(/reader\.html#practice-census$/)
    await page.locator('#practice-census .problem details').last().locator('summary').click()
    await expect(page.locator('#practice-census .problem details').last()).toContainText(
      getLesson('census').workshop.solution,
    )
  } finally {
    await page.close()
  }
})

import { evidence } from '../src/content/evidence.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { eras, getLesson, lessons } from '../src/content/index.ts'
import { fieldwork } from '../src/content/fieldwork.ts'
import { projectGuide } from '../src/content/projects.ts'
import { seminars, sourceFor } from '../src/content/seminars.ts'
import { nextWeek, terms, weekFromId, weekFromKey, weekHref, weeks } from '../src/content/schedule.ts'

test('Every study has its own source investigation, linked comparison and self-check', () => {
  assert.deepEqual(new Set(Object.keys(fieldwork)), new Set(lessons.map((l) => l.id)))
  for (const idx of [0, 2]) {
    assert.equal(new Set(Object.values(fieldwork).map((row) => row[idx])).size, lessons.length)
  }
  for (const l of lessons) {
    const [study, related, selfCheck] = fieldwork[l.id]
    const pair = getLesson(related)
    assert.ok(pair && l.id !== related)
    assert.equal(l.returnVisit.notes.length, 2)
    for (const [i, lesson] of [l, pair].entries()) {
      const note = l.returnVisit.notes[i]
      assert.ok(lesson.sources[note.source - 1], l.title)
      assert.ok(note.text.trim(), l.title)
    }
    for (const [number, heading] of Object.entries(l.headings)) {
      assert.ok(heading.trim() && l.story[Number(number) - 1], l.title)
    }
    for (const exercise of [l.workshop, l.returnVisit]) {
      for (const value of Object.values(exercise)) {
        if (typeof value === 'string') assert.ok(value.trim(), l.title)
      }
    }
    for (const text of [study, l.returnVisit.task, selfCheck]) assert.ok(text.length > 80, l.title)
  }
})
test('Four years each hold two 18-week terms with no dead ends or duplicate identifiers', () => {
  assert.equal(weeks.length, 144)
  assert.equal(
    new Set(weeks.filter((w) => w.phase === 'connect').map((w) => w.title)).size,
    lessons.length,
  )
  for (const [i, e] of eras.entries()) {
    const guide = projectGuide(i)
    assert.ok(guide.readings.length >= 2 && guide.readings.every((work) => work?.url), e.title)
    for (const part of ['case', 'task', 'draft', 'objection', 'check', 'revision']) {
      assert.ok(guide[part].trim(), e.title + ' · ' + part)
    }
  }
  assert.equal(new Set(weeks.map((w) => w.key)).size, 144)
  terms.forEach((term, i) => {
    assert.equal(term.length, 18)
    assert.equal(term[17].title, eras[i].project)
    for (let j = 0; j < 18; j++) {
      const w = term[j]
      assert.equal(w.era, i)
      assert.equal(w.termWeek, j + 1)
      assert.equal(w.year, 1 + Math.floor(i / 2))
      assert.equal(w.number, i * 18 + j + 1)
      assert.equal(w.phase, j === 16 ? 'build' : j === 17 ? 'revise' : j % 2 ? 'connect' : 'field')
      assert.equal(weekFromId(weekHref(w).split('/').at(-1)), w)
      assert.equal(weekFromKey(w.key), w)
    }
  })
})
test('Each week has its own substantial reading, traceable sources and evidence exercise', () => {
  assert.deepEqual(new Set(Object.keys(seminars)), new Set(weeks.map((w) => w.key)))
  const titles = new Set()
  const examples = new Set()
  for (const w of weeks) {
    const { title, sections, exercise: e } = seminars[w.key]
    titles.add(title)
    examples.add(e.example)
    assert.ok(title.trim() && sections.length >= 2, w.key)
    const paragraphs = sections.flatMap((section) => section.paragraphs)
    assert.ok(paragraphs.join(' ').split(/\s+/).length >= 300, w.key)
    const cited = new Set()
    for (const s of sections) {
      assert.ok(s.title.trim() && s.sources.length && s.paragraphs.every((p) => p.trim()), w.key)
      for (const ref of s.sources) {
        const { lesson, reading } = sourceFor(ref)
        assert.ok(reading?.url, w.key + ' · ' + ref)
        cited.add(lesson.id)
      }
    }
    if (w.lesson) assert.ok(cited.has(w.lesson.id), w.key)
    if (w.phase === 'connect') assert.ok(cited.has(fieldwork[w.lesson.id][1]), w.key)
    assert.ok(e.title.trim() && e.question.trim() && e.task.trim() && e.example.trim(), w.key)
    assert.ok(e.rows.length >= 3 && e.rows.flat().every((v) => v.trim()), w.key)
    assert.equal(e.choices.length, 3, w.key)
    assert.ok(e.choices[e.answer] && e.choices.flat().every((v) => v.trim()), w.key)
  }
  assert.equal(titles.size, weeks.length)
  assert.equal(examples.size, weeks.length)
})

test('Workbook resume stays on an unfinished activity, then advances or wraps around', () => {
  assert.equal(nextWeek([], ''), weeks[0])
  const last = weeks.at(-1)
  assert.equal(nextWeek([], last.key), last)
  assert.equal(nextWeek([last.key], last.key), weeks[0])
  assert.equal(
    nextWeek(
      weeks.map((w) => w.key),
      last.key,
    ),
    undefined,
  )
})

test('Each weekly investigation has a distinct worked note citing sources in that lesson', () => {
  assert.deepEqual(new Set(Object.keys(evidence)), new Set(lessons.map((l) => l.id)))
  const used = new Set()
  for (const l of lessons) {
    const [numbers, ...parts] = evidence[l.id]
    assert.ok(numbers.length > 0)
    assert.equal(new Set(numbers).size, numbers.length)
    for (const n of numbers) assert.ok(Number.isInteger(n) && l.sources[n - 1], l.id + ' · source ' + n)
    assert.equal(parts.length, 3)
    for (const text of parts) {
      assert.ok(text.trim().length > 55 && !used.has(text), l.id + ' · ' + text)
      used.add(text)
    }
  }
})

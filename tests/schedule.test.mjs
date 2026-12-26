import { evidence } from '../src/content/evidence.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { eras, getLesson, lessons } from '../src/content/index.ts'
import { fieldwork } from '../src/content/fieldwork.ts'
import { nextWeek, terms, weekFromId, weekFromKey, weekHref, weeks } from '../src/content/schedule.ts'

test('Every study has its own source investigation, linked comparison and self-check', () => {
  assert.deepEqual(new Set(Object.keys(fieldwork)), new Set(lessons.map((l) => l.id)))
  for (const idx of [0, 2, 3]) {
    assert.equal(new Set(Object.values(fieldwork).map((row) => row[idx])).size, lessons.length)
  }
  for (const l of lessons) {
    const [study, related, compare, selfCheck] = fieldwork[l.id]
    assert.ok(getLesson(related) && l.id !== related)
    for (const text of [study, compare, selfCheck]) assert.ok(text.length > 80, l.title)
  }
})
test('Four years each hold two 18-week terms with no dead ends or duplicate identifiers', () => {
  assert.equal(weeks.length, 144)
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

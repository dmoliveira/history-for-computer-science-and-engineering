import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  lessons,
  eras,
  films,
  getLesson,
  inEra,
  labLessons,
  ordered,
  transcripts,
} from '../src/content/index.ts'
import { terms } from '../src/content/glossary.ts'
import { answerCheck, day, due, fresh, nextStudy, parseProgress, toggle } from '../src/progress.ts'

test('Every era contains five core and three advanced studies with exercises and readings', () => {
  assert.equal(eras.length, 8)
  assert.equal(new Set(lessons.map((l) => l.id)).size, 64)
  assert.equal(new Set(lessons.map((l) => l.question)).size, 64)
  assert.equal(new Set(lessons.map((l) => l.prompt)).size, 64)
  eras.forEach((e, i) => {
    assert.equal(inEra(i).filter((l) => l.level === 'Core').length, 5)
    assert.equal(inEra(i).filter((l) => l.level === 'Advanced').length, 3)
    assert.equal(getLesson(labLessons[i]).era, i)
    assert.equal(e.tasks.length, 3)
    assert.ok(transcripts[e.id].length > 100)
    assert.ok(readFileSync('public/art/era-' + (i + 1) + '.webp').length > 30000)
    assert.ok(readFileSync('public/labs/' + e.id + '.jpg').length > 5000)
    assert.ok(readFileSync('public/media/' + e.id + '.mp3').length > 80000)
  })
  lessons.forEach((l) => {
    assert.ok(/^[a-z-]+$/.test(l.id))
    assert.ok(Number.isInteger(l.year) && l.year !== 0)
    assert.ok(Math.abs(l.coords[0]) <= 180 && Math.abs(l.coords[1]) <= 90)
    assert.ok(l.story.join(' ').split(' ').length > 70, l.title)
    assert.ok(l.sources.length >= 2)
    assert.equal(new Set(l.options).size, 3)
    assert.ok(l.options[l.answer])
    assert.deepEqual(
      Object.keys(l.hints).map(Number),
      [0, 1, 2].filter((i) => i !== l.answer),
    )
    assert.ok(Object.values(l.hints).every((h) => h.length > 42))
    assert.ok(l.reason && l.sample && l.prompt && l.lens)
    for (const s of l.sources) {
      assert.equal(new URL(s.url).protocol, 'https:')
      assert.ok(s.name)
    }
  })
  assert.equal(new Set(lessons.flatMap((l) => Object.values(l.hints))).size, 128)
  assert.ok(terms.every((t) => getLesson(t[2])))
  assert.ok(ordered.every((l, i) => !i || l.year >= ordered[i - 1].year))
})

test('Each film has its MP4, poster, matching English captions and lesson', () => {
  for (const f of films) {
    assert.ok(getLesson(f.lesson))
    const file = 'public/media/' + f.id
    const captions = readFileSync(file + '.vtt', 'utf8')
    assert.ok(captions.startsWith('WEBVTT'))
    const text = captions
      .split('\n')
      .filter((t) => t && !t.includes('-->'))
      .slice(1)
      .join(' ')
    assert.equal(text, transcripts[f.id])
    assert.ok(
      readFileSync(file + '.mp4')
        .subarray(4, 8)
        .toString() === 'ftyp',
    )
    assert.ok(readFileSync(file + '.webp').length > 1000)
  }
})
test('Review intervals require elapsed time. An error makes the item due immediately.', () => {
  const l = lessons[0],
    t = 1000
  let p = answerCheck(fresh(), l, l.answer, t)
  assert.equal(due(p, t).length, 0)
  assert.equal(p.review[l.id].due, t + day)
  p = answerCheck(p, l, l.answer, t + 60)
  assert.equal(p.review[l.id].due, t + day)
  assert.equal(due(p, t + day)[0], l)
  p = answerCheck(p, l, l.answer, t + day)
  assert.equal(p.review[l.id].due, t + day * 4)
  p = answerCheck(p, l, (l.answer + 1) % 3, t + day * 4)
  assert.equal(due(p, t + day * 4)[0], l)
  assert.equal(p.review[l.id].stage, -1)
  assert.deepEqual(parseProgress(JSON.stringify(p)), p)
})
test('Records can be exported and malformed replacements are rejected', () => {
  const p = fresh()
  p.notes['reading-traces'] = '<html>My notes</html>'
  p.done = ['aqueduct']
  p.tasks = ['empires-0']
  p.saved = toggle([], lessons[2].id)
  assert.deepEqual(parseProgress(JSON.stringify(p)), p)
  assert.deepEqual(toggle(p.saved, p.saved[0]), [])
  for (const change of [
    { done: ['not-a-lesson'] },
    { tasks: ['origins-3'] },
    { version: 0 },
    { saved: false },
    { notes: { 'reading-traces': 'a'.repeat(4001) } },
    { review: { 'reading-traces': { due: 'soon' } } },
  ]) {
    assert.throws(() => parseProgress(JSON.stringify({ ...p, ...change })))
  }
})
test('Continue follows the current lesson then wraps to unfinished studies', () => {
  const p = fresh()
  assert.equal(nextStudy(p), lessons[0])
  p.last = lessons.at(-1).id
  assert.equal(nextStudy(p), lessons.at(-1))
  p.done = [p.last]
  assert.equal(nextStudy(p), lessons[0])
  p.done = lessons.map((l) => l.id)
  assert.equal(nextStudy(p), undefined)
})

test('Opening a previous course backup preserves lessons and starts the workbook empty', () => {
  const previous = {
    version: 1,
    last: 'aqueduct',
    done: ['aqueduct'],
    saved: ['web'],
    notes: { 'lab-empires': '12 m' },
    review: {},
    tasks: ['digital-1'],
  }
  const now = parseProgress(JSON.stringify(previous))
  assert.deepEqual(now, { ...fresh(), ...previous, version: 2 })
  const updated = {
    ...now,
    labs: ['empires'],
    lastWeek: 'field-aqueduct',
    weeks: ['field-aqueduct'],
    notes: { ...now.notes, 'field-aqueduct': 'One source' },
  }
  assert.deepEqual(parseProgress(JSON.stringify(updated)), updated)
  const previousV2 = { ...updated }
  delete previousV2.choices
  assert.deepEqual(parseProgress(JSON.stringify(previousV2)), updated)
  const answered = { ...updated, choices: { 'field-aqueduct': 0, 'revise-digital': 2 } }
  assert.deepEqual(parseProgress(JSON.stringify(answered)), answered)
  for (const change of [
    { choices: [] },
    { choices: { 'field-missing': 1 } },
    { choices: { 'field-aqueduct': -1 } },
    { choices: { 'field-aqueduct': 3 } },
    { choices: { 'revise-digital': '2' } },
    { weeks: ['bogus'] },
    { lastWeek: 'missing' },
    { labs: ['empires', 'empires'] },
    { labs: ['digital', 'fake'] },
    { notes: { 'field-missing': 'A' } },
  ]) {
    assert.throws(() => parseProgress(JSON.stringify({ ...updated, ...change })))
  }
})

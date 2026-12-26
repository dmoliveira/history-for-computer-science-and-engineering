import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findWorks, kinds, normalise, reference, readingList } from '../src/content/references.ts'
import { lessons } from '../src/content/index.ts'

test('Every case links a passage to a source and gives each reading a distinct prompt', () => {
  const works = new Map()
  const prompts = new Set()
  for (const { id, sources, story } of lessons) {
    assert.ok(
      sources.some((ref) => ref.supports?.length),
      id,
    )
    assert.equal(new Set(sources.map((ref) => ref.url)).size, sources.length, id)
    const positions = sources.map((r) => r.supports?.[0] ?? Infinity)
    assert.deepEqual(
      positions,
      [...positions].sort((a, b) => a - b),
      id + ' · number sources in reading order',
    )
    for (const { url, name, kind, note, supports } of sources) {
      const label = id + ' → ' + name
      const parsed = new URL(url)
      assert.equal(parsed.protocol, 'https:', label)
      assert.equal(parsed.username + parsed.password, '', label)
      assert.doesNotMatch(url, /\s|[?&](utm_|trk=|fbclid)/i, label)
      if (supports !== undefined) {
        assert.ok(supports.length > 0, label)
        assert.deepEqual(
          [...new Set(supports)].sort((a, b) => a - b),
          supports,
          label,
        )
        for (const n of supports) assert.ok(Number.isInteger(n) && n >= 1 && n <= story.length, label)
      }
      assert.ok(Object.hasOwn(kinds, kind) && note.trim().length >= 65, label)
      assert.ok(!prompts.has(note), 'A reading needs case-specific guidance in ' + label)
      prompts.add(note)
      if (works.has(url)) assert.deepEqual(works.get(url), { name, kind }, label)
      works.set(url, { name, kind })
      if (parsed.hostname === 'openstax.org') {
        const [, volume, chapter, section] = parsed.pathname.match(/volume-(\d+)\/pages\/(\d+)-(\d+)/)
        assert.ok(name.includes('World History ' + volume + ', §' + chapter + '.' + section), label)
      }
    }
  }
})

test('The catalogue groups identical URLs after filtering, preserving each lesson’s prompt', () => {
  const works = findWorks(lessons)
  const all = lessons.flatMap((l) => l.sources)
  assert.equal(works.length, new Set(all.map((r) => r.url)).size)
  assert.equal(works.flatMap((w) => w.uses).length, all.length)
  assert.deepEqual(findWorks(lessons, { only: [] }), [])
  const shared = works.find((w) => w.uses.length > 1)
  const { lesson, reading, number } = shared.uses[1]
  const match = findWorks(lessons, { only: [lesson.id] }).find((w) => w.url === shared.url)
  assert.deepEqual(match.uses, [{ lesson, reading, number }])
  assert.equal(lesson.sources[number - 1], reading)
  assert.doesNotMatch(
    readingList([match]),
    new RegExp('Lesson ' + String(shared.uses[0].lesson.number).padStart(2, '0') + ' ·'),
  )
})

test('Search handles accents and combined filters, including the first era', () => {
  assert.equal(normalise('  NÎMES '), 'nimes')
  const filters = { query: 'jebel richter', era: '0', kind: 'Research' }
  const works = findWorks(lessons, filters)
  assert.equal(works.length, 1)
  assert.match(works[0].name, /Richter/)
  assert.deepEqual(findWorks(lessons, { ...filters, era: '1' }), [])
  assert.deepEqual(findWorks(lessons, { ...filters, kind: 'Object' }), [])
  assert.ok(findWorks(lessons, { query: 'catalhoyuk' }).length)
})

test('Reference copies and the Markdown collection use the title, actual URL and matching prompts', () => {
  const works = findWorks(lessons)
  const md = readingList(works)
  assert.equal(md.match(/^## /gm).length, works.length)
  assert.ok(md.endsWith('\n'))
  for (const work of works) {
    assert.equal(reference(work), work.name + '\n' + work.url)
    assert.ok(md.includes('[' + work.name + '](<' + work.url + '>)'))
    for (const { reading } of work.uses) assert.ok(md.includes(reading.note))
  }
})

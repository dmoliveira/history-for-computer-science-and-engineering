import { test } from 'node:test'
import assert from 'node:assert/strict'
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
      assert.ok(kind && note.trim().length >= 65, label)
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

import test from 'node:test'
import assert from 'node:assert/strict'
import { getLesson, lessons } from '../src/content/index.ts'
import { tracks, getTrack, studyPath, resumeIn } from '../src/content/tracks.ts'
import { fresh, parseProgress, nextStudy } from '../src/progress.ts'

test('The six routes have stable links, no duplicates and a lesson for every step', () => {
  assert.equal(new Set(tracks.map((t) => t.id)).size, 6)
  for (const t of tracks) {
    assert.equal(new Set(t.ids).size, t.ids.length)
    assert.ok(t.ids.every((id) => getLesson(id)))
    for (const [i, id] of t.ids.entries()) {
      assert.equal(studyPath(id, t.id), 'lesson/' + id + '/' + t.id)
      assert.equal(resumeIn(t, id, t.ids.slice(0, i)), id)
      assert.equal(resumeIn(t, id, t.ids.slice(0, i + 1)), t.ids[i + 1])
    }
  }
  for (const level of ['core', 'advanced']) {
    assert.deepEqual(
      getTrack(level).ids,
      lessons.filter((l) => l.level.toLowerCase() === level).map((l) => l.id),
    )
  }
  assert.equal(studyPath('aqueduct', 'computing'), 'lesson/aqueduct')
})

test('Continue follows the chosen route, wraps to unfinished cases and accepts old backups', () => {
  const t = getTrack('computing')
  const p = { ...fresh(), last: t.ids[0], track: t.id, done: [t.ids[0]] }
  const restored = parseProgress(JSON.stringify(p))
  assert.deepEqual(restored, p)
  assert.equal(nextStudy(restored).id, t.ids[1])
  p.last = t.ids.at(-1)
  p.done = [p.last]
  assert.equal(nextStudy(p).id, t.ids[0])
  p.done = t.ids
  assert.ok(!t.ids.includes(nextStudy(p).id))
  assert.throws(() => parseProgress(JSON.stringify({ ...p, track: 'unknown' })))
  assert.throws(() => parseProgress(JSON.stringify({ ...p, last: 'aqueduct' })))
  delete p.track
  assert.deepEqual(parseProgress(JSON.stringify(p)), p)
})

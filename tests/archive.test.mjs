import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadImage } from '@napi-rs/canvas'
import { exhibits } from '../src/content/archive.ts'
import { getLesson } from '../src/content/index.ts'
import { fresh, parseProgress } from '../src/progress.ts'
import { place, shift, whole } from '../src/views/magnifier.ts'

test('Each era has a cited, zoomable study and a valid private notebook', async () => {
  const p = fresh()
  const credits = readFileSync('docs/archive.md', 'utf8')
  assert.equal(exhibits.length, 8)
  assert.equal(exhibits.flatMap((e) => e.images).length, 9)
  for (const [i, e] of exhibits.entries()) {
    assert.equal(getLesson(e.lesson).era, i)
    assert.ok(credits.includes(e.catalogue))
    assert.equal(e.details.length, 3)
    p.notes['object-' + e.lesson] = e.title
    for (const photo of e.images) {
      assert.ok(photo.alt.length > 70)
      const src = await loadImage(readFileSync('public/archive/' + photo.file + '.webp'))
      const thumb = await loadImage(readFileSync('public/archive/' + photo.file + '-small.webp'))
      assert.equal(src.width, photo.width)
      assert.equal(src.height, photo.height)
      assert.ok(Math.abs(thumb.width / thumb.height - src.width / src.height) < 0.01)
      assert.ok(Math.max(thumb.width, thumb.height) <= 600)
    }
    for (const detail of e.details) {
      const [x, y, z] = detail.focus
      assert.ok(e.images[detail.image ?? 0])
      assert.ok(x > 0 && x < 1 && y > 0 && y < 1 && z > 1 && z <= 6)
      assert.ok(detail.question.endsWith('?') && detail.reading.length > 90)
    }
  }
  assert.deepEqual(parseProgress(JSON.stringify(p)), p)
  assert.throws(() => parseProgress(JSON.stringify({ ...p, notes: { 'object-none': 'invalid' } })))
})

test('The whole image is initially visible and all detail targets remain in view', () => {
  for (const frame of [
    { width: 280, height: 326 },
    { width: 797, height: 550 },
    { width: 310, height: 180 },
  ]) {
    for (const e of exhibits) {
      for (const detail of e.details) {
        const photo = e.images[detail.image ?? 0]
        const start = place(photo, frame, whole)
        assert.ok(start.width <= frame.width + 0.001 && start.height <= frame.height + 0.001)
        const [x, y, zoom] = detail.focus
        const area = place(photo, frame, { x, y, zoom })
        assert.ok(x * area.width + area.left >= 0 && x * area.width + area.left <= frame.width)
        assert.ok(y * area.height + area.top >= 0 && y * area.height + area.top <= frame.height)
        for (const dir of [-1, 1]) {
          const moved = shift(photo, frame, { x, y, zoom }, 1e6 * dir, 1e6 * dir)
          assert.ok(moved.x >= 0 && moved.x <= 1 && moved.y >= 0 && moved.y <= 1)
          const v = place(photo, frame, moved)
          if (v.width > frame.width) assert.ok(v.left <= 0 && v.left + v.width >= frame.width - 0.001)
          if (v.height > frame.height) assert.ok(v.top <= 0 && v.top + v.height >= frame.height - 0.001)
        }
      }
    }
  }
})

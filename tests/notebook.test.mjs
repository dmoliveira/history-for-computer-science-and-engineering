import test from 'node:test'
import assert from 'node:assert/strict'
import { openNotebook } from '../src/notebook.ts'
import { storageKey, fresh } from '../src/progress.ts'

function store() {
  return {
    data: null,
    writes: 0,
    getItem(key) {
      assert.equal(key, storageKey)
      return this.data
    },
    setItem(key, data) {
      assert.equal(key, storageKey)
      this.writes++
      this.data = data
    },
  }
}

const addNote = (id, note) => (p) => ({ ...p, notes: { ...p.notes, [id]: note } })

test('Independent edits start from the latest copy and refresh never writes an older record', () => {
  const disk = store()
  const first = openNotebook(() => disk)
  const other = openNotebook(() => disk)
  first.read()
  other.read()
  assert.equal(disk.writes, 0)
  first.edit(addNote('web', 'Requests'))
  other.edit(addNote('loom', 'Rows'))
  first.edit((p) => ({ ...p, saved: ['loom'] }))
  assert.deepEqual(other.read().p.notes, { web: 'Requests', loom: 'Rows' })
  assert.deepEqual(other.read().p.saved, ['loom'])
  assert.equal(disk.writes, 3)
  disk.data = null
  assert.deepEqual(first.read().p, fresh())
  assert.deepEqual(other.read().p, fresh())
  assert.equal(disk.writes, 3)
})

test('An unreadable notebook stays untouched while the learner works in temporary storage', () => {
  const disk = store()
  disk.data = 'incomplete record'
  const session = openNotebook(() => disk)
  const temp = session.edit(addNote('web', 'Temporary response'))
  assert.equal(temp.writable, false)
  assert.equal(temp.original, disk.data)
  assert.equal(session.read().p.notes.web, 'Temporary response')
  assert.equal(disk.writes, 0)
  const recovered = session.replace(temp.p)
  assert.equal(recovered.writable, true)
  assert.equal(recovered.original, undefined)
  assert.deepEqual(openNotebook(() => disk).read(), recovered)
})

test('A full or disabled store leaves the session usable and the last saved version intact', () => {
  const disk = store()
  const session = openNotebook(() => disk)
  const saved = session.edit(addNote('loom', 'Pattern')).p
  disk.setItem = () => {
    throw Error('Quota')
  }
  const failed = session.edit(addNote('web', 'Still in memory'))
  assert.equal(failed.writable, false)
  assert.deepEqual(JSON.parse(disk.data), saved)
  assert.equal(session.read().p.notes.web, 'Still in memory')
  const blocked = openNotebook(() => {
    throw Error('Blocked')
  })
  assert.equal(blocked.read().writable, false)
  assert.equal(blocked.replace(saved).writable, false)
  assert.equal(blocked.read().p.notes.loom, 'Pattern')
})

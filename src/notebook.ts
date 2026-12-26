import { fresh, parseProgress, storageKey } from './progress.ts'
import type { Progress } from './progress.ts'

type RecordStore = Pick<Storage, 'getItem' | 'setItem'>
export type Edit = (previous: Progress) => Progress
export type Snapshot = { p: Progress; writable: boolean; original?: string }

// Treat storage events as notifications, not writes. A delayed event may describe
// an older notebook than the one other tabs have already saved.
export function openNotebook(storage: () => RecordStore) {
  let view: Snapshot = { p: fresh(), writable: true }
  let last: string | null = null

  function read() {
    // Keep temporary edits intact if the browser blocks storage or a record is damaged.
    if (!view.writable) return view
    let raw: string | null = null
    try {
      raw = storage().getItem(storageKey)
      if (raw !== last) {
        const p = raw === null ? fresh() : parseProgress(raw)
        view = { p, writable: true }
        last = raw
      }
    } catch {
      view = { ...view, writable: false, original: raw ?? undefined }
    }
    return view
  }

  // May be called directly only for an explicitly confirmed reset or restore.
  function replace(p: Progress) {
    try {
      const raw = JSON.stringify(p)
      storage().setItem(storageKey, raw)
      view = { p, writable: true }
      last = raw
    } catch {
      view = { ...view, p, writable: false }
    }
    return view
  }

  function edit(change: Edit) {
    // Start each local operation from the latest committed record, even before
    // this tab has received the other tab's change notification.
    const current = read()
    const p = change(current.p)
    if (p === current.p) return current
    if (current.writable) return replace(p)
    view = { ...current, p }
    return view
  }

  return { read, edit, replace }
}

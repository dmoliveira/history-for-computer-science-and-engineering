import { eras, lessons, getLesson } from './content/index.ts'
import { exhibits } from './content/archive.ts'
import { trackFor, resumeIn } from './content/tracks.ts'
import { weeks } from './content/schedule.ts'
import type { Lesson } from './content/types.ts'

// Keep the existing key so earlier course records are upgraded in place.
export const storageKey = 'epoch-history:student:v1'
export const day = 86400000
export const intervals = [1, 3, 7, 21, 60, 120]
export interface Review {
  due: number
  stage: number
  attempts: number
  correct: number
  last: number
}
export interface Progress {
  version: 2
  labs: string[]
  weeks: string[]
  choices: Record<string, number>
  lastWeek: string
  last: string
  track?: string
  saved: string[]
  done: string[]
  notes: Record<string, string>
  review: Record<string, Review>
  tasks: string[]
}
export const fresh = (): Progress => ({
  version: 2,
  labs: [],
  weeks: [],
  choices: {},
  lastWeek: '',
  last: '',
  saved: [],
  done: [],
  notes: {},
  review: {},
  tasks: [],
})
export const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((k) => k !== id) : [...list, id]
export const due = (p: Progress, now = Date.now()) =>
  lessons
    .filter((l) => p.review[l.id]?.due <= now)
    .sort((a, b) => p.review[a.id].due - p.review[b.id].due)

export function nextStudy(p: Progress) {
  const track = trackFor(p.last, p.track)
  const within = track && resumeIn(track, p.last, p.done)
  if (within) return getLesson(within)
  const last = getLesson(p.last)
  if (last && !p.done.includes(last.id)) return last
  return (
    lessons.find((l) => l.number > (last?.number || 0) && !p.done.includes(l.id)) ||
    lessons.find((l) => !p.done.includes(l.id))
  )
}

// Repeating an answer before it falls due cannot accelerate its review interval.
export function answerCheck(p: Progress, l: Lesson, choice: number, now = Date.now()): Progress {
  if (!Number.isInteger(choice) || choice < 0 || choice >= l.options.length) return p
  const prior = p.review[l.id]
  const ok = choice === l.answer
  const held = ok && prior && prior.stage >= 0 && prior.due > now
  const stage = ok ? Math.min((prior?.stage ?? -1) + (held ? 0 : 1), intervals.length - 1) : -1
  const entry: Review = {
    due: held ? prior.due : ok ? now + intervals[stage] * day : now,
    attempts: (prior?.attempts ?? 0) + 1,
    correct: (prior?.correct ?? 0) + Number(ok),
    last: choice,
    stage,
  }
  return { ...p, review: { ...p.review, [l.id]: entry } }
}

export const taskKeys = eras.flatMap((e) => e.tasks.map((_, i) => e.id + '-' + i))
const weekKeys = weeks.map((w) => w.key)
export const noteKeys = [
  ...weekKeys,
  ...exhibits.map((e) => 'object-' + e.lesson),
  ...lessons.map((l) => l.id),
  ...eras.flatMap((e) => ['project-' + e.id, 'lab-' + e.id]),
]
const ids = lessons.map((l) => l.id)
const object = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)
const count = (v: unknown): v is number => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0
function check(valid: unknown): asserts valid {
  if (!valid) throw Error('This file is not a valid Epoch backup. Your records have not changed.')
}
function keys(v: unknown, allowed: string[]) {
  check(
    Array.isArray(v) &&
      v.length <= allowed.length &&
      v.every((k) => allowed.includes(k)) &&
      new Set(v).size === v.length,
  )
  return v as string[]
}
// Rebuild only recognised fields. Notes are rendered as plain text.
export function parseProgress(raw: string): Progress {
  const data: unknown = JSON.parse(raw)
  check(
    object(data) &&
      (data.version === 1 || data.version === 2) &&
      typeof data.last === 'string' &&
      (!data.last || ids.includes(data.last)),
  )
  const p = fresh()
  p.last = data.last
  if (data.track !== undefined) {
    check(typeof data.track === 'string' && trackFor(p.last, data.track))
    p.track = data.track
  }
  p.done = keys(data.done, ids)
  p.saved = keys(data.saved, ids)
  p.tasks = keys(data.tasks, taskKeys)
  if (data.version === 2) {
    p.labs = keys(
      data.labs,
      eras.map((e) => e.id),
    )
    p.weeks = keys(data.weeks, weekKeys)
    if (data.choices !== undefined) {
      check(object(data.choices))
      for (const [key, choice] of Object.entries(data.choices)) {
        check(weekKeys.includes(key) && count(choice) && choice < 3)
        p.choices[key] = choice
      }
    }
    check(typeof data.lastWeek === 'string' && (!data.lastWeek || weekKeys.includes(data.lastWeek)))
    p.lastWeek = data.lastWeek
  }
  check(object(data.notes) && object(data.review))
  for (const [key, value] of Object.entries(data.notes)) {
    check(noteKeys.includes(key) && typeof value === 'string' && value.length <= 4000)
    p.notes[key] = value
  }
  for (const [key, value] of Object.entries(data.review)) {
    check(ids.includes(key) && object(value))
    const { due, stage, attempts, correct, last } = value
    check(
      count(due) &&
        due < 8640000000000000 &&
        typeof stage === 'number' &&
        Number.isInteger(stage) &&
        stage >= -1 &&
        stage < intervals.length &&
        count(attempts) &&
        count(correct) &&
        attempts > 0 &&
        attempts >= correct &&
        count(last) &&
        last < 3,
    )
    p.review[key] = { due, stage, attempts, correct, last }
  }
  return p
}

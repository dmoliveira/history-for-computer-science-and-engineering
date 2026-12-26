import { eras, inEra } from './index.ts'
import type { Lesson } from './types.ts'

export const phases = {
  field: 'Investigate a source',
  connect: 'Connect two cases',
  build: 'Draft a project',
  revise: 'Review and revise',
}
export type Phase = keyof typeof phases
export interface Week {
  key: string
  number: number
  termWeek: number
  era: number
  year: number
  term: number
  phase: Phase
  title: string
  lesson?: Lesson
}
function termPlan(era: number) {
  const e = eras[era]
  const weeks: Week[] = []
  function add(phase: Phase, lesson?: Lesson) {
    const termWeek = weeks.length + 1
    weeks.push({
      key: phase + '-' + (lesson?.id ?? e.id),
      number: era * 18 + termWeek,
      termWeek,
      era,
      phase,
      lesson,
      title:
        (phase === 'connect' ? lesson?.returnVisit?.title : undefined) ?? lesson?.title ?? e.project,
      year: Math.floor(era / 2) + 1,
      term: (era % 2) + 1,
    })
  }
  for (const l of inEra(era)) {
    add('field', l)
    add('connect', l)
  }
  add('build')
  add('revise')
  return weeks
}
export const terms = eras.map((_, i) => termPlan(i))
export const weeks = terms.flat()
export const weekHref = (w: Week) => '#/week/' + w.number
export const weekFromId = (id: string) => weeks.find((w) => String(w.number) === id)
export const weekFromKey = (key: string) => weeks.find((w) => w.key === key)

export function nextWeek(completed: string[], last: string) {
  const active = weekFromKey(last)
  if (active && !completed.includes(active.key)) return active
  return (
    weeks.find((w) => w.number > (active?.number ?? 0) && !completed.includes(w.key)) ??
    weeks.find((w) => !completed.includes(w.key))
  )
}

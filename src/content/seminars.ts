import { getLesson } from './index.ts'
import { origins } from './seminars/origins.ts'
import { cities } from './seminars/cities.ts'
import { empires } from './seminars/empires.ts'
import { networks } from './seminars/networks.ts'
import { oceans } from './seminars/oceans.ts'
import { industry } from './seminars/industry.ts'
import { signals } from './seminars/signals.ts'
import { digital } from './seminars/digital.ts'

import type { Seminar, Source } from './seminars/types.ts'
export type { Seminar } from './seminars/types.ts'

export const seminars: Record<string, Seminar> = {
  ...origins,
  ...cities,
  ...empires,
  ...networks,
  ...oceans,
  ...industry,
  ...signals,
  ...digital,
}

export function sourceFor([id, n]: Source) {
  const lesson = getLesson(id)!
  return { lesson, number: n, reading: lesson.sources[n - 1] }
}

export function readingText({ title, sections }: Seminar) {
  return [title, ...sections.flatMap((s) => [s.title, ...s.paragraphs])]
}

export function exerciseText(e: Seminar['exercise']) {
  return [e.title, ...e.rows.flat(), e.question, ...e.choices.map(([answer]) => answer), e.task]
}

export function seminarText(seminar: Seminar) {
  return [...readingText(seminar), ...exerciseText(seminar.exercise)]
}

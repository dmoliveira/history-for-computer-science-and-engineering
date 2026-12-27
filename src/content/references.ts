import { seminars, seminarText } from './seminars.ts'
import { ordinal } from './index.ts'
import type { Lesson, Reading, SourceKind } from './types.ts'

/** These describe what to examine at a link, independently of a source’s age or trustworthiness. */
export const kinds: Record<SourceKind, string> = {
  Object:
    'Inspect an artefact, photograph or facsimile. Separate details you can see from the curator’s interpretation.',
  Document:
    'Read a text, law, letter or technical specification. Check the date, audience and translator or editor.',
  Testimony:
    'Listen to a participant or read a recollection. Distinguish the event from the later telling.',
  Data: 'Inspect a chart or dataset. Record the unit, population, period, filters and any estimates.',
  Research: 'Follow a scholarly argument. Identify the sample, method and limits of the conclusion.',
  Overview:
    'Use a synthesis for context. Trace a specific assertion back to its evidence before citing it.',
  Method:
    'Try a tool, convention or worked example. Check its assumptions before applying it to another case.',
}

export function normalise(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

export function lessonText(l: Lesson) {
  return [
    l.topic,
    l.place,
    l.date,
    l.lead,
    l.story.join(' '),
    ...Object.values(l.headings),
    l.workshop.title,
    l.workshop.setup,
    l.workshop.task,
    l.lens,
    ...seminarText(seminars['field-' + l.id]),
    ...l.sources.map((s) => s.name + ' ' + s.note),
  ].join(' ')
}

export interface Work {
  name: string
  url: string
  kind: SourceKind
  uses: { lesson: Lesson; reading: Reading; number: number }[]
}

interface Selection {
  query?: string
  era?: string
  kind?: string
  only?: string[]
}

/** Filter before grouping. A shared chapter keeps the prompts that match this particular selection. */
export function findWorks(lessons: Lesson[], selection: Selection = {}) {
  const results = new Map<string, Work>()
  const words = normalise(selection.query || '')
    .split(/\s+/)
    .filter(Boolean)
  for (const lesson of lessons) {
    if (selection.era && selection.era !== String(lesson.era)) continue
    if (selection.only && !selection.only.includes(lesson.id)) continue
    lesson.sources.forEach((reading, index) => {
      const { name, url, kind, note } = reading
      if (selection.kind && selection.kind !== kind) return
      if (words.length) {
        const searchable = normalise(
          [name, kind, note, url, lesson.title, lesson.topic, lesson.place, lesson.date].join(' '),
        )
        if (!words.every((word) => searchable.includes(word))) return
      }
      if (!results.has(url)) results.set(url, { name, url, kind, uses: [] })
      results.get(url)!.uses.push({ lesson, reading, number: index + 1 })
    })
  }
  return [...results.values()]
}

export function reference({ name, url }: Pick<Reading, 'name' | 'url'>) {
  return name + '\n' + url
}

export function readingList(works: Work[]) {
  const lines = [
    '# Epoch · Reading list',
    '',
    'Use these references as starting points. Add the edition, precise location and date you consulted each work. The prompts are by Epoch.',
    '',
  ]
  for (const work of works) {
    lines.push('## [' + work.name + '](<' + work.url + '>)', '', work.kind, '')
    for (const { lesson, reading, number } of work.uses) {
      lines.push(
        '- **Lesson ' +
          ordinal(lesson.number) +
          ' · ' +
          lesson.title +
          ' [' +
          number +
          ']** ' +
          reading.note,
      )
    }
    lines.push('')
  }
  return lines.join('\n')
}

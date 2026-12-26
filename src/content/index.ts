import { eras } from './eras.ts'
import { studies as one } from './era1.ts'
import { studies as two } from './era2.ts'
import { studies as three } from './era3.ts'
import { studies as four } from './era4.ts'
import { studies as five } from './era5.ts'
import { studies as six } from './era6.ts'
import { studies as seven } from './era7.ts'
import { studies as eight } from './era8.ts'
import type { Lesson } from './types.ts'

export { eras }
export type { Lesson, Period } from './types.ts'
export { transcripts } from './audio.ts'
export const lessons: Lesson[] = [one, two, three, four, five, six, seven, eight].flatMap(
  (studies, era) =>
    studies.map((study, index) => ({
      ...study,
      era,
      index,
      number: era * 8 + index + 1,
      level: index < 5 ? ('Core' as const) : ('Advanced' as const),
      minutes: index < 5 ? 15 : 25,
    })),
)
export const getLesson = (id: string) => lessons.find((x) => x.id === id)
export const inEra = (era: number) => lessons.filter((x) => x.era === era)
export const ordinal = (n: number) => String(n).padStart(2, '0')
export const art = (era: number) => './art/era-' + (era + 1) + '.webp'
export const repo = 'https://github.com/dmoliveira/history-for-computer-science-and-engineering'
export const discussion = repo + '/discussions'
export const donate = 'https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00'
export const films = [
  {
    id: 'intro',
    duration: '0:41',
    title: 'How water crossed a valley',
    lesson: 'aqueduct',
    description:
      'The film exaggerates a 20 cm drop over a kilometre. Its claim about level ground assumes uniform flow driven by gravity. With changing depth, water can cross a level stretch. The monument guide gives about 25 cm per kilometre for the full route.',
  },
  {
    id: 'industry',
    duration: '0:29',
    title: 'How a loom reads a pattern',
    lesson: 'loom',
    description:
      'Watch a chain of punched cards select warp threads. One change to the fifth card alters a row of the cloth.',
  },
  {
    id: 'digital',
    duration: '0:31',
    title: 'One page, several requests',
    lesson: 'web',
    description:
      'See a browser fetch a document, a picture and audio. One missing resource leaves the rest of the page intact.',
  },
]
export const labLessons = [
  'reading-traces',
  'clay-accounts',
  'aqueduct',
  'sahel',
  'printing',
  'loom',
  'telegraph',
  'internet',
]
export const ordered = [...lessons].sort((a, b) => a.year - b.year)

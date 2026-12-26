import { lessons } from './index.ts'

export type Track = {
  id: string
  name: string
  intro: string
  ids: string[]
}

export const themes: Track[] = [
  {
    id: 'method',
    name: 'How to study history',
    intro:
      'Start with evidence, dating and historical argument. Practise comparing sources before working on a museum case.',
    ids: [
      'reading-traces',
      'deep-time',
      'mobility',
      'foragers',
      'ochre',
      'settlement',
      'judgment',
      'photograph',
    ],
  },
  {
    id: 'computing',
    name: 'Computing & information',
    intro:
      'Compare physical marks, mathematical procedures, punched cards and packets. Identify which conventions make a record readable.',
    ids: [
      'ochre',
      'clay-accounts',
      'sixty',
      'maya-time',
      'algebra',
      'khipu',
      'printing',
      'loom',
      'lovelace',
      'telegraph',
      'census',
      'programming',
      'internet',
      'web',
      'evaluation',
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering & infrastructure',
    intro:
      'Follow resources through supply chains and public works. Bring a sketchbook for assumptions, bottlenecks and units.',
    ids: [
      'farming',
      'rooftops',
      'nile',
      'giza',
      'indus',
      'royal-road',
      'aqueduct',
      'monsoon',
      'pacific',
      'steam',
      'railway-time',
      'rail-workers',
      'chips',
      'apollo',
      'energy',
    ],
  },
  {
    id: 'society',
    name: 'Power & society',
    intro:
      'Ask how people challenged the categories and institutions around them. Read at least one account from outside the authority in each case.',
    ids: [
      'oracle-bones',
      'athens',
      'rome-labour',
      'sahel',
      'zimbabwe',
      'tenochtitlan',
      'atlantic',
      'haiti',
      'frontier',
      'cotton',
      'voting',
      'salt-march',
      'deportations',
      'bandung',
      'evaluation',
    ],
  },
]

export const levels: Track[] = (['Core', 'Advanced'] as const).map((level) => ({
  id: level.toLowerCase(),
  name: level + ' route',
  intro:
    level === 'Core'
      ? 'Work through the five core studies in each era. The next lesson takes you straight into the next period after each group of five.'
      : 'Study three advanced cases from each era. Bring a notebook for calculations, source comparisons and competing interpretations.',
  ids: lessons.filter((l) => l.level === level).map((l) => l.id),
}))
export const tracks = [...themes, ...levels]
export const getTrack = (slug?: string) => tracks.find((t) => t.id === slug)
export function trackFor(lesson: string, slug?: string) {
  const t = getTrack(slug)
  return t?.ids.includes(lesson) ? t : undefined
}
export function studyPath(id: string, slug?: string) {
  const track = trackFor(id, slug)
  return 'lesson/' + id + (track ? '/' + track.id : '')
}
export function resumeIn(track: Track, last: string, completed: string[]) {
  const start = Math.max(0, track.ids.indexOf(last))
  return [...track.ids.slice(start), ...track.ids.slice(0, start)].find((id) => !completed.includes(id))
}

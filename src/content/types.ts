export type SourceKind =
  'Object' | 'Document' | 'Testimony' | 'Data' | 'Research' | 'Overview' | 'Method'

export type Reading = {
  name: string
  url: string
  kind: SourceKind
  /** One-based story paragraphs with a claim this reading helps the student check. */
  supports?: number[]
  note: string
}
export interface Workshop {
  title: string
  setup: string
  task: string
  hint: string
  solution: string
}
export interface CaseNote {
  /** Index into the local reading list, starting at one. */
  source: number
  text: string
}
export interface ReturnVisit {
  title: string
  /** The two cases, in the order used in fieldwork.ts. */
  notes: [CaseNote, CaseNote]
  task: string
  example: string
}

export interface Study {
  id: string
  title: string
  date: string
  year: number
  place: string
  coords: [number, number]
  topic: string
  lead: string
  story: string[]
  /** A short heading above the indicated paragraph, using the same numbering as citations. */
  headings?: Record<number, string>
  workshop?: Workshop
  returnVisit?: ReturnVisit
  lens: string
  prompt: string
  sample: string
  question: string
  options: string[]
  answer: number
  hints: Partial<Record<number, string>>
  reason: string
  sources: Reading[]
}
export interface Lesson extends Study {
  era: number
  level: 'Core' | 'Advanced'
  index: number
  number: number
  minutes: number
}
export interface Period {
  id: string
  title: string
  span: string
  alt: string
  intro: string
  project: string
  brief: string
  tasks: [string, string, string]
  lab: string
  labIntro: string
  bridge: string
}

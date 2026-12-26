export type SourceKind =
  | 'Object'
  | 'Document'
  | 'Testimony'
  | 'Data'
  | 'Research'
  | 'Overview'
  | 'Method'

export type Reading = {
  name: string
  url: string
  kind?: SourceKind
  /** One-based paragraph with a specific claim supported by this reading. */
  supports?: number
  note?: string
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

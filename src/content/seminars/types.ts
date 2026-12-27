export type Source = [lesson: string, number: number]
export interface Seminar {
  title: string
  sections: {
    title: string
    paragraphs: string[]
    sources: Source[]
  }[]
  exercise: {
    title: string
    rows: [record: string, observation: string][]
    question: string
    choices: [answer: string, explanation: string][]
    answer: number
    task: string
    example: string
  }
}

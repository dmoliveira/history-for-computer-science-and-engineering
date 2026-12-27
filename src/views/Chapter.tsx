import { Fragment } from 'react'
import { ArrowDown, Lightbulb } from 'lucide-react'
import type { Lesson, Workshop } from '../content/types.ts'
import { seminars } from '../content/seminars.ts'
import { CaseReading } from './Seminar.tsx'
import { Citations, focusAt } from './Readings.tsx'
import './chapter.css'

type Destination = [id: string, label: string]

export function Outline({ items }: { items: Destination[] }) {
  return (
    <nav className="outline" aria-label="Jump to a section">
      {items.map(([id, label]) => (
        <button key={id} type="button" onClick={() => focusAt(id)}>
          {label} <ArrowDown size={14} aria-hidden />
        </button>
      ))}
    </nav>
  )
}

export function Chapter({ lesson, weekly = false }: { lesson: Lesson; weekly?: boolean }) {
  const Heading = weekly ? 'h3' : 'h2'
  const headings = lesson.headings
  const outline: Destination[] = Object.entries(headings).map(([n, name]) => ['passage-' + n, name])
  const seminar = seminars['field-' + lesson.id]
  outline.push(['case-study', seminar.title])
  if (weekly)
    outline.push(
      ['investigation', 'Investigate'],
      ['source-note', 'Source note'],
      ['evidence-study', 'Evidence exercise'],
      ['week-notebook', 'Notebook'],
    )
  else
    outline.push(
      ['evidence', 'Sources'],
      ['practice', 'Practice'],
      ['evidence-study', 'Evidence exercise'],
      ['checkpoint', 'Knowledge check'],
    )
  return (
    <>
      <Outline items={outline} />
      <div className="prose">
        <p className="lead">{lesson.lead}</p>
        {lesson.story.map((paragraph, i) => (
          <Fragment key={i}>
            {headings[i + 1] && (
              <Heading id={'passage-' + (i + 1)} tabIndex={-1} className="passage">
                {headings[i + 1]}
              </Heading>
            )}
            <p>
              {paragraph}
              <Citations lesson={lesson} paragraph={i + 1} />
            </p>
          </Fragment>
        ))}
        <CaseReading seminar={seminar} weekly={weekly} />
        <div className="insight">
          <Heading>
            <Lightbulb aria-hidden /> Engineering perspective
          </Heading>
          <p>{lesson.lens}</p>
        </div>
      </div>
    </>
  )
}

export function Exercise({ problem }: { problem: Workshop }) {
  return (
    <div className="exercise">
      <h3>{problem.title}</h3>
      <p>{problem.setup}</p>
      <p className="exercise-task">{problem.task}</p>
      <details className="example">
        <summary>See a hint</summary>
        <p>{problem.hint}</p>
      </details>
      <details className="example">
        <summary>Show the solution</summary>
        <p>{problem.solution}</p>
      </details>
    </div>
  )
}

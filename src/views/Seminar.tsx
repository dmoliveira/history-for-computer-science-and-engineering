import { ArrowRight, CheckCircle2, PencilLine, TriangleAlert } from 'lucide-react'
import { seminars, sourceFor } from '../content/seminars.ts'
import type { Week } from '../content/schedule.ts'
import type { Seminar } from '../content/seminars.ts'
import { useStudent } from '../state.tsx'
import { Outside } from '../common.tsx'
import { focusAt } from './Readings.tsx'
import './seminar.css'

export function CaseReading({ seminar, weekly = false }: { seminar: Seminar; weekly?: boolean }) {
  const Heading = weekly ? 'h3' : 'h2'
  const Subheading = weekly ? 'h4' : 'h3'
  return (
    <div className="prose case-study">
      <Heading id="case-study" tabIndex={-1}>
        {seminar.title}
      </Heading>
      {seminar.sections.map((section) => (
        <div key={section.title}>
          <Subheading>{section.title}</Subheading>
          {section.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <ul className="case-sources" aria-label={'Sources for ' + section.title}>
            {section.sources.map((citation) => {
              const { reading } = sourceFor(citation)
              return (
                <li key={reading.url}>
                  <Outside href={reading.url}>{reading.name}</Outside>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function EvidenceStudy({ week, noteId = week.key }: { week: Week; noteId?: string }) {
  const { p, update } = useStudent()
  const e = seminars[week.key].exercise
  const response = p.choices[week.key]
  const correct = response === e.answer
  const weekly = noteId === week.key
  const Heading = weekly ? 'h2' : 'h3'
  const Subheading = weekly ? 'h3' : 'h4'
  return (
    <div className="evidence-study" id="evidence-study" tabIndex={-1}>
      <Heading>
        {e.title}
        {weekly && <small>{week.lesson ? 25 : 15} min</small>}
      </Heading>
      <table aria-label={e.title}>
        <tbody>
          {e.rows.map(([record, detail]) => (
            <tr key={record}>
              <th scope="row">{record}</th>
              <td>{detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="decision" role="group" aria-labelledby="decision-question">
        <Subheading id="decision-question">{e.question}</Subheading>
        <div className="options">
          {e.choices.map(([answer], i) => (
            <button
              type="button"
              key={answer}
              aria-pressed={response === i}
              className={response === i ? (correct ? 'right' : 'wrong') : ''}
              onClick={() => update((s) => ({ ...s, choices: { ...s.choices, [week.key]: i } }))}
            >
              <span aria-hidden>{String.fromCharCode(65 + i)}</span>
              {answer}
              {response === i &&
                (correct ? <CheckCircle2 aria-hidden /> : <TriangleAlert aria-hidden />)}
            </button>
          ))}
        </div>
        <div role="status" aria-atomic="true">
          {response !== undefined && (
            <div className={'decision-result ' + (correct ? 'right' : 'wrong')}>
              <strong>{correct ? 'Supported by the evidence.' : 'Try another reading.'}</strong>{' '}
              {e.choices[response][1]}
            </div>
          )}
        </div>
      </div>
      <Subheading>Write your argument</Subheading>
      <p>{e.task}</p>
      <button className="link" type="button" onClick={() => focusAt('note-' + noteId)}>
        <PencilLine size={17} /> Write in your notebook <ArrowRight size={17} />
      </button>
      <details className="example">
        <summary>Compare with a worked example</summary>
        <p>{e.example}</p>
      </details>
    </div>
  )
}

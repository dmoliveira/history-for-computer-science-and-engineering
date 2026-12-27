import { useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FlaskConical,
  PencilLine,
  Printer,
} from 'lucide-react'
import { art, eras, getLesson, labLessons, ordinal } from '../content/index.ts'
import { exhibitFor, archivePath } from '../content/archive.ts'
import { evidence } from '../content/evidence.ts'
import { projectGuide } from '../content/projects.ts'
import { fieldwork } from '../content/fieldwork.ts'
import { phases, terms, weekHref, weeks } from '../content/schedule.ts'
import type { Week } from '../content/schedule.ts'
import { Readings, SourceLink } from './Readings.tsx'
import { seminars } from '../content/seminars.ts'
import { CaseReading, EvidenceStudy } from './Seminar.tsx'
import { Chapter, Exercise, Outline } from './Chapter.tsx'
import { Breadcrumbs, Notes, LocationMap, Outside, ReadAloud } from '../common.tsx'
import { useStudent } from '../state.tsx'
import { toggle } from '../progress.ts'
import './week.css'

function ProjectWeeks({ w }: { w: Week }) {
  const e = eras[w.era]
  const guide = projectGuide(w.era)
  const draft = w.phase === 'build'
  return (
    <>
      <section id="project-case" tabIndex={-1}>
        <h2>
          {draft ? 'Define the question' : 'Return with fresh eyes'} <small>20 min</small>
        </h2>
        <h3>{guide.title}</h3>
        <p>{draft ? guide.case : guide.objection}</p>
        <ul className="note-works" aria-label="Sources for this example">
          {guide.readings.map((work) => (
            <li key={work.url}>
              <Outside href={work.url}>{work.name}</Outside>
            </li>
          ))}
        </ul>
        {draft ? (
          <p>{e.tasks[0]}</p>
        ) : (
          <a className="link" href={weekHref(weeks[w.number - 2])}>
            Reopen the draft <ArrowRight />
          </a>
        )}
        <ReadAloud seminar={seminars[w.key]} />
        <CaseReading seminar={seminars[w.key]} weekly />
      </section>
      <section id="project-work" tabIndex={-1}>
        <h2>
          {draft ? 'Make a first version' : 'Revise the project'} <small>40 min</small>
        </h2>
        <p className="case-task">{draft ? guide.task : guide.check}</p>
        <details className="example project-sample">
          <summary>{draft ? 'See a first draft' : 'Compare a revision'}</summary>
          <p>{draft ? guide.draft : guide.revision}</p>
        </details>
        <p>{draft ? e.tasks[1] : e.tasks[2]}</p>
        <a className="link" href={'#/project/' + e.id}>
          Open the project checklist <ArrowRight />
        </a>
      </section>
      <section>
        <h2>
          {draft ? 'Leave a question' : 'Make a connection'} <small>15 min</small>
        </h2>
        {draft ? (
          <p>
            Save a dated copy with your sources. Which claim would you most like another reader to
            challenge? Write it in your notebook and give the evidence for it.
          </p>
        ) : (
          <>
            <p>{e.bridge}</p>
            <p>
              Compare your two versions. Quote one sentence you changed and explain which evidence or
              objection led you to revise it. If you share your work, leave out private notes.
            </p>
            <a className="link" href="#/community">
              Find the discussion rooms <ArrowRight />
            </a>
          </>
        )}
      </section>
    </>
  )
}

function Studio({ w }: { w: Week }) {
  const e = eras[w.era]
  const l = w.lesson
  if (!l) return <ProjectWeeks w={w} />
  const [inquiry, related, reflection] = fieldwork[l.id]
  const pair = getLesson(related)!
  const [numbers, record, interpretation, limit] = evidence[l.id]
  const item = exhibitFor(l.id)
  const visit = l.returnVisit
  return w.phase === 'field' ? (
    <>
      <section>
        <h2>
          Read the case <small>25 min</small>
        </h2>
        <ReadAloud lesson={l} />
        <Chapter lesson={l} weekly />
        <a className="link" href={'#/lesson/' + l.id}>
          <BookOpen />
          Open the lesson and knowledge check <ArrowRight />
        </a>
      </section>
      <section className="sources" id="investigation" tabIndex={-1}>
        <h2>
          Investigate <small>25 min</small>
        </h2>
        <p>{inquiry}</p>
        {item && (
          <a className="link" href={archivePath(item)}>
            Inspect the visual source · {item.title} <ArrowRight />
          </a>
        )}
        <Readings lesson={l} />
        <SourceLink lesson={l} />
        <Exercise problem={l.workshop} />
      </section>
      <section id="source-note" tabIndex={-1}>
        <h2>
          Make a source note <small>15 min</small>
        </h2>
        <p>
          Name the creator, item and exact location. Separate a detail you can point to from what you
          think it means. End with a question another source could answer. Draft your note below, then
          compare.
        </p>
        <details className="example evidence-note">
          <summary>Compare a worked source note</summary>
          <p>
            <strong>Observation.</strong> {record}
          </p>
          <p>
            <strong>Interpretation.</strong> {interpretation}
          </p>
          <p>
            <strong>Limit.</strong> {limit}
          </p>
          <ol className="note-works" aria-label="Sources used in this example">
            {numbers.map((n) => {
              const work = l.sources[n - 1]
              return (
                <li key={work.url} value={n}>
                  <Outside href={work.url}>{work.name}</Outside>
                </li>
              )
            })}
          </ol>
          <p>
            Could another reader find your detail? Add the page, object number or caption. Distinguish
            the date of the object from the date of a modern account. Put exact words in quotation marks.
          </p>
          <a className="link" href={'./evidence.html#' + l.id}>
            Print worked notes <ArrowRight />
          </a>
        </details>
      </section>
    </>
  ) : (
    <>
      <section>
        <h2>
          Recall the case <small>10 min</small>
        </h2>
        <p>Answer from memory before opening your notes. {l.question}</p>
        <details className="example">
          <summary>Check your reasoning</summary>
          <p>
            {l.options[l.answer].replace(/[.!?]$/, '')}. {l.reason}
          </p>
        </details>
      </section>
      <section id="comparison" tabIndex={-1}>
        <h2>
          Compare the evidence <small>40 min</small>
        </h2>
        {[l, pair].map((caseStudy, i) => {
          const note = visit.notes[i]
          const source = caseStudy.sources[note.source - 1]
          return (
            <div className="case-reading" key={caseStudy.id}>
              <p>{note.text}</p>
              <Outside href={source.url}>{source.name}</Outside>
            </div>
          )
        })}
        <ReadAloud seminar={seminars[w.key]} />
        <CaseReading seminar={seminars[w.key]} weekly />
        <div className="compare-pair">
          {[l, pair].map((s) => (
            <a key={s.id} href={'#/lesson/' + s.id}>
              <LocationMap lesson={s} />
              <span>
                <small>
                  {s.place} · {s.date}
                </small>
                <strong>
                  {s.title} <ArrowRight size={16} />
                </strong>
              </span>
            </a>
          ))}
        </div>
        <p className="case-task">{visit.task}</p>
        {labLessons[w.era] === l.id && (
          <a className="link" href={'#/lab/' + e.id}>
            <FlaskConical />
            {e.lab} <ArrowRight />
          </a>
        )}
      </section>
      <section id="revision" tabIndex={-1}>
        <h2>
          Revise one claim <small>15 min</small>
        </h2>
        <p>
          Write your comparison below. Open the check after your first attempt. Identify a sentence you
          would now qualify and the evidence that changed your mind.
        </p>
        <details className="example">
          <summary>A point to check</summary>
          <p>{reflection}</p>
        </details>
        <details className="example comparison-sample">
          <summary>Compare a worked response</summary>
          <p>{visit.example}</p>
        </details>
      </section>
    </>
  )
}

export default function Workbook({ w }: { w: Week }) {
  const { p, update, notice } = useStudent()
  const e = eras[w.era],
    term = terms[w.era]
  const prev = weeks[w.number - 2],
    next = weeks[w.number]
  const done = p.weeks.includes(w.key)
  const finished = term.filter((s) => p.weeks.includes(s.key)).length
  const earlier = prev && (w.phase === 'connect' || w.phase === 'revise') ? p.notes[prev.key] : undefined
  useEffect(() => {
    update((s) => (s.lastWeek === w.key ? s : { ...s, lastWeek: w.key }))
  }, [update, w.key])
  function mark() {
    update((s) => ({ ...s, weeks: toggle(s.weeks, w.key) }))
    notice(done ? 'Week reopened' : 'Week ' + w.number + ' complete')
  }
  return (
    <div className="shell workbook">
      <Breadcrumbs
        items={[
          ['Study plan', 'plan'],
          [e.title, 'era/' + e.id],
          ['Week ' + w.termWeek, ''],
        ]}
      />
      <div className="workbook-grid">
        <article>
          <div className="eyebrow">
            Year {w.year}
            <i />
            Term {w.term}
            <i />
            Week {w.termWeek} of 18
          </div>
          <h1>{w.title}</h1>
          <div className="metadata">
            <strong>{phases[w.phase]}</strong>
            <span>
              <Clock3 />
              About 90 minutes
            </span>
          </div>
          {!w.lesson && <p className="lede">{e.brief}</p>}
          {w.phase !== 'field' && (
            <Outline
              items={
                w.phase === 'connect'
                  ? [
                      ['comparison', 'Compare the cases'],
                      ['case-study', seminars[w.key].title],
                      ['revision', 'Revise your claim'],
                      ['evidence-study', 'Evidence exercise'],
                      ['week-notebook', 'Notebook'],
                    ]
                  : [
                      ['project-case', 'Read the example'],
                      ['case-study', seminars[w.key].title],
                      ['project-work', w.phase === 'build' ? 'Draft' : 'Revise'],
                      ['evidence-study', 'Evidence exercise'],
                      ['week-notebook', 'Notebook'],
                    ]
              }
            />
          )}
          <div className="work-steps">
            <Studio w={w} />
          </div>
          <EvidenceStudy week={w} />
          {earlier && (
            <details className="example earlier">
              <summary>See last week’s entry</summary>
              <p>{earlier}</p>
            </details>
          )}
          <div id="week-notebook" tabIndex={-1}>
            <Notes
              id={w.key}
              label={'Course week ' + w.number + ' notebook'}
              hint={
                w.phase === 'field'
                  ? 'Source, observation, interpretation and open question…'
                  : w.phase === 'connect'
                    ? 'First explanation, limits of the comparison and revision…'
                    : 'Keep your sources, decisions and questions about your project…'
              }
            />
          </div>
          <div className="finish">
            <button
              className={'btn ' + (done ? 'success' : 'primary')}
              aria-pressed={done}
              onClick={mark}
            >
              {done ? <CheckCircle2 /> : <Check />}
              {done ? 'Week complete · undo' : 'Mark week complete'}
            </button>
            <a className="btn soft" href={next ? weekHref(next) : '#/library'}>
              {next ? 'Next week' : 'My learning'} <ArrowRight />
            </a>
          </div>
          <p className="week-hint">
            Mark the week complete after writing your response. You can revisit your answer and notes any
            time.
          </p>
          {prev && (
            <a className="link" href={weekHref(prev)}>
              <ArrowLeft />
              Previous week
            </a>
          )}
        </article>
        <aside className="side week-side">
          <div className="term-progress">
            <img src={art(w.era)} alt={e.alt} />
            <div>
              <small>
                Course week {w.number} of {weeks.length}
              </small>
              <h2>{e.title}</h2>
              <p>{finished} of 18 weeks complete in this term</p>
              <nav className="week-dots" aria-label="Weeks in this term">
                {term.map((v) => {
                  const checked = p.weeks.includes(v.key)
                  return (
                    <a
                      key={v.key}
                      href={weekHref(v)}
                      aria-current={v.key === w.key ? 'step' : undefined}
                      className={checked ? 'success' : ''}
                      title={phases[v.phase] + ' · ' + v.title}
                      aria-label={
                        'Week ' +
                        ordinal(v.termWeek) +
                        ' · ' +
                        phases[v.phase] +
                        ' · ' +
                        v.title +
                        (checked ? ' · completed' : '')
                      }
                    >
                      {checked ? <Check size={18} /> : ordinal(v.termWeek)}
                    </a>
                  )
                })}
              </nav>
              <label className="select">
                <select
                  aria-label="Jump to a study week"
                  value={w.number}
                  onChange={(ev) => {
                    location.hash = '/week/' + ev.target.value
                  }}
                >
                  {terms.map((list, i) => (
                    <optgroup label={'Year ' + list[0].year + ' · ' + eras[i].title} key={i}>
                      {list.map((v) => (
                        <option key={v.number} value={v.number}>
                          {v.number} · {phases[v.phase]} · {v.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown size={16} />
              </label>
            </div>
          </div>
          <a className="link" href="#/plan">
            <PencilLine />
            All study routes
          </a>
          <a className="link" href={'./workbook.html#week-' + w.number} target="_blank" rel="noopener">
            <Printer />
            Print the workbook
          </a>
          <a className="link" href="#/library/notes">
            <BookOpen />
            My notebook
          </a>
        </aside>
      </div>
    </div>
  )
}

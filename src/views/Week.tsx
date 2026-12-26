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
import { fieldwork } from '../content/fieldwork.ts'
import { phases, terms, weekHref, weeks } from '../content/schedule.ts'
import type { Week } from '../content/schedule.ts'
import { Readings, SourceLink } from './Readings.tsx'
import { Chapter, Exercise, Outline } from './Chapter.tsx'
import { Breadcrumbs, Notes, LocationMap, Outside } from '../common.tsx'
import { useStudent } from '../state.tsx'
import { toggle } from '../progress.ts'
import './week.css'

function Studio({ w }: { w: Week }) {
  const e = eras[w.era],
    l = w.lesson
  if (!l)
    return w.phase === 'build' ? (
      <>
        <section>
          <h2>
            Define the question <small>15 min</small>
          </h2>
          <p>{e.tasks[0]}</p>
          <a className="link" href={'#/era/' + e.id}>
            Return to the era <ArrowRight />
          </a>
        </section>
        <section>
          <h2>
            Make a first version <small>35 min</small>
          </h2>
          <p>{e.tasks[1]}</p>
          <a className="link" href={'#/project/' + e.id}>
            Open the project checklist <ArrowRight />
          </a>
        </section>
        <section>
          <h2>
            Leave a question <small>10 min</small>
          </h2>
          <p>
            Identify a decision you want a reader to challenge. Keep a dated first version with a source
            list. Use the space below for your reasoning or a description of a drawing you made
            elsewhere.
          </p>
        </section>
      </>
    ) : (
      <>
        <section>
          <h2>
            Return with fresh eyes <small>15 min</small>
          </h2>
          <p>
            Read last week’s draft. Find a claim a reader could reasonably doubt. Trace it to the object,
            document or calculation that supports it. If there is a gap, mark it.
          </p>
          <a className="link" href={weekHref(weeks[w.number - 2])}>
            Reopen the draft <ArrowRight />
          </a>
        </section>
        <section>
          <h2>
            Revise the project <small>30 min</small>
          </h2>
          <p>{e.tasks[2]}</p>
          <p>
            If you are studying alone, write the strongest objection you can think of before replying to
            it.
          </p>
          <a className="link" href={'#/project/' + e.id}>
            Record project milestones <ArrowRight />
          </a>
        </section>
        <section>
          <h2>
            Make a connection <small>15 min</small>
          </h2>
          <p>{e.bridge}</p>
          <p>
            Finish with a before-and-after example of how your work changed. Keep a copy with your
            sources. You can share a version without private notes in the community.
          </p>
          <a className="link" href="#/community">
            Find the discussion rooms <ArrowRight />
          </a>
        </section>
      </>
    )
  const [inquiry, related, comparison, reflection] = fieldwork[l.id]
  const pair = getLesson(related)!
  const [numbers, record, interpretation, limit] = evidence[l.id]
  const item = exhibitFor(l.id)
  const visit = l.returnVisit
  return w.phase === 'field' ? (
    <>
      <section>
        <h2>
          Read the case <small>15 min</small>
        </h2>
        {l.headings ? <Chapter lesson={l} weekly /> : <p>{l.lead}</p>}
        <a className="link" href={'#/lesson/' + l.id}>
          <BookOpen />
          Open the lesson and knowledge check <ArrowRight />
        </a>
      </section>
      <section className="sources" id="investigation" tabIndex={-1}>
        <h2>
          Investigate <small>30 min</small>
        </h2>
        <p>{inquiry}</p>
        {item && (
          <a className="link" href={archivePath(item)}>
            Inspect the visual source · {item.title} <ArrowRight />
          </a>
        )}
        <Readings lesson={l} returnLinks={!!l.headings} />
        <SourceLink lesson={l} />
        {l.workshop && <Exercise problem={l.workshop} />}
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
          Compare the evidence <small>35 min</small>
        </h2>
        {visit ? (
          <>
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
          </>
        ) : (
          <p>{comparison}</p>
        )}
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
        {visit && <p className="case-task">{visit.task}</p>}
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
        {visit && (
          <details className="example comparison-sample">
            <summary>Compare a worked response</summary>
            <p>{visit.example}</p>
          </details>
        )}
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
              About 1 hour
            </span>
          </div>
          {!w.lesson && <p className="lede">{e.brief}</p>}
          {w.phase === 'connect' && (
            <Outline
              items={[
                ['comparison', 'Compare the cases'],
                ['revision', 'Revise your claim'],
              ]}
            />
          )}
          <div className="work-steps">
            <Studio w={w} />
          </div>
          {earlier && (
            <details className="example earlier">
              <summary>See last week’s entry</summary>
              <p>{earlier}</p>
            </details>
          )}
          <Notes
            id={w.key}
            label={'Course week ' + w.number + ' notebook'}
            hint={
              w.phase === 'field'
                ? 'Source, observation, interpretation and open question…'
                : w.phase === 'connect'
                  ? 'First explanation, limits of the comparison and revision…'
                  : 'Save your source list, decisions and any changes to your project…'
            }
          />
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
            Week, lesson and project records are separate. Update each as you finish it.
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

import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FlaskConical,
  Lightbulb,
  MapPin,
  MessagesSquare,
  PlayCircle,
  RotateCcw,
  TriangleAlert,
} from 'lucide-react'
import { eras, lessons, getLesson, films, inEra, ordinal, discussion } from '../content/index.ts'
import { exhibitFor, archivePath, archiveImage } from '../content/archive.ts'
import { studyPath } from '../content/tracks.ts'
import type { Track } from '../content/tracks.ts'
import type { Lesson } from '../content/types.ts'
import { answerCheck, due, toggle } from '../progress.ts'
import { useStudent } from '../state.tsx'
import {
  Breadcrumbs,
  LocationMap,
  Save,
  CopyLink,
  ReadAloud,
  Outside,
  Notes,
  Next,
  Modal,
  Heading,
  LessonRow,
} from '../common.tsx'
import { terms, weekHref } from '../content/schedule.ts'
import { Film } from './Explore.tsx'

export function Checkpoint({
  lesson: l,
  onAnswer,
}: {
  lesson: Lesson
  onAnswer?: (ok: boolean) => void
}) {
  const { p, update } = useStudent()
  const entry = p.review[l.id]
  const [answer, setAnswer] = useState<number | null>(null)
  const [shift, rotate] = useState(() => (entry?.attempts ?? 0) % 3)
  const correct = answer === l.answer
  return (
    <section className="quiz" aria-label="Knowledge check">
      <h2 className="visually-hidden">Knowledge check</h2>
      <div className="eyebrow" aria-hidden="true">
        Knowledge check
      </div>
      <h3>{l.question}</h3>
      <div className="options">
        {[0, 1, 2].map((n) => {
          const i = (n + shift) % 3,
            chosen = i === answer
          return (
            <button
              key={n}
              className={chosen ? (correct ? 'right' : 'wrong') : ''}
              disabled={answer !== null}
              onClick={() => {
                setAnswer(i)
                update((s) => answerCheck(s, l, i))
                onAnswer?.(i === l.answer)
              }}
            >
              <span>{String.fromCharCode(65 + n)}</span>
              {l.options[i]}
              {chosen && (correct ? <CheckCircle2 /> : <TriangleAlert />)}
            </button>
          )
        })}
      </div>
      <div role="status">
        {answer !== null && (
          <div className={'feedback ' + (correct ? 'right' : 'wrong')}>
            <strong>{correct ? 'Correct.' : 'Try a different explanation.'}</strong>{' '}
            {correct ? l.reason : l.hints[answer]}
            {!correct && (
              <details>
                <summary>Show the reasoning</summary>
                <p>{l.reason}</p>
              </details>
            )}
            {correct && entry && (
              <p>
                Next review ·{' '}
                {new Date(entry.due).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            )}
            {!correct && (
              <button
                className="link"
                onClick={() => {
                  setAnswer(null)
                  rotate((shift + 1) % 3)
                }}
              >
                <RotateCcw size={16} /> Try again
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
export function Study({ l, track }: { l: Lesson; track?: Track }) {
  const { p, update, notice } = useStudent()
  const [watch, setWatch] = useState(false)
  const e = eras[l.era]
  const exhibit = exhibitFor(l.id)
  const film = films.find((v) => v.lesson === l.id)
  const done = p.done.includes(l.id)
  const pos = track ? track.ids.indexOf(l.id) : l.number - 1
  const next = track ? getLesson(track.ids[pos + 1]) : lessons[pos + 1],
    prev = track ? getLesson(track.ids[pos - 1]) : lessons[pos - 1]
  const isEnd = !track && l.index === 7
  const pathTo = (id: string) => '#/' + studyPath(id, track?.id)
  const inquiry = terms[l.era][l.index * 2]
  const partner = terms[l.era][l.index * 2 + 1]
  const which = p.lastWeek === partner.key || p.weeks.includes(inquiry.key) ? partner : inquiry
  useEffect(() => {
    update((s) => {
      if (s.last === l.id && s.track === track?.id) return s
      const current = { ...s, last: l.id }
      if (track) current.track = track.id
      else delete current.track
      return current
    })
  }, [l.id, track, update])
  function mark() {
    update((s) => ({ ...s, done: toggle(s.done, l.id) }))
    notice(done ? 'Lesson reopened' : 'Lesson complete')
  }
  return (
    <div className="shell reading">
      <Breadcrumbs
        items={
          track
            ? [
                [track.name, 'plan/' + track.id],
                ['Lesson ' + (pos + 1) + ' of ' + track.ids.length, ''],
              ]
            : [
                [e.title, 'era/' + e.id],
                ['Lesson ' + (l.index + 1), ''],
              ]
        }
      />
      <div className="columns reader">
        <article>
          <div className="eyebrow">
            Era {ordinal(l.era + 1)} <i /> {l.level} <i /> {l.topic}
          </div>
          <h1>{l.title}</h1>
          <div className="metadata">
            <span>
              <MapPin />
              {l.place}
            </span>
            <span>{l.date}</span>
            <span>
              <Clock3 />
              {l.minutes} min with practice
            </span>
          </div>
          <div className="toolbar">
            <Save lesson={l} words />
            <ReadAloud lesson={l} />
            <CopyLink />
            <a className="link print-link" href={'./reader.html#' + l.id} target="_blank" rel="noopener">
              Print edition
            </a>
          </div>
          <div className="prose">
            <p className="lead">{l.lead}</p>
            {l.story.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <section className="insight">
              <h2>
                <Lightbulb /> Engineering perspective
              </h2>
              <p>{l.lens}</p>
            </section>
          </div>
          {film && (
            <button className="watch-row" onClick={() => setWatch(true)}>
              <PlayCircle />
              {film.title}
              <small>{film.duration}</small>
            </button>
          )}
          {watch && film && (
            <Modal title={film.title} close={() => setWatch(false)} large>
              <Film id={film.id} auto />
            </Modal>
          )}
          {exhibit && (
            <a className="archive-jump" href={archivePath(exhibit)}>
              <img loading="lazy" alt="" src={archiveImage(exhibit.images[0], true)} />
              <span>
                <small>Visual archive · Inspect the evidence</small>
                <strong>{exhibit.title}</strong>
              </span>
              <ArrowRight size={19} />
            </a>
          )}
          <section className="sources">
            <h2>Read the evidence</h2>
            <p>
              Choose a reading. Identify one detail that supports this account and one question the
              reading leaves open.
            </p>
            <ul>
              {l.sources.map((r) => (
                <li key={r.url}>
                  <Outside href={r.url}>{r.name}</Outside>
                </li>
              ))}
            </ul>
          </section>
          <section className="practice">
            <h2>Try it yourself</h2>
            <p>{l.prompt}</p>
            <Notes
              id={l.id}
              label="Your response"
              hint="Write a first answer. After comparing, add one revision and the evidence that changed your mind."
            />
            <details className="example">
              <summary>Compare with a worked answer</summary>
              <p>{l.sample}</p>
            </details>
          </section>
          <Checkpoint lesson={l} />
          <div className="finish">
            <button
              className={'btn ' + (done ? 'success' : 'primary')}
              aria-pressed={done}
              onClick={mark}
            >
              {done ? <CheckCircle2 /> : <Check />}
              {done ? 'Completed · undo' : 'Mark complete'}
            </button>
            {track && !next ? (
              <Next path={'plan/' + track.id}>Return to route</Next>
            ) : isEnd ? (
              <Next path={'project/' + e.id}>Era project</Next>
            ) : (
              next && (
                <a className="btn soft" href={pathTo(next.id)}>
                  {track ? 'Next in route' : 'Next lesson'} <ArrowRight />
                </a>
              )
            )}
          </div>
          <div className="split-links">
            {prev && (
              <a href={pathTo(prev.id)}>
                <ArrowLeft size={16} />
                {prev.title}
              </a>
            )}
            {next && (
              <a href={pathTo(next.id)}>
                {next.title}
                <ArrowRight size={16} />
              </a>
            )}
          </div>
        </article>
        <aside className="side">
          <div className="contents">
            <a
              href={'#/timeline/' + l.id}
              className="locate"
              aria-label={'View on globe · ' + l.place + ' · timeline'}
            >
              <LocationMap lesson={l} />
              <span>
                <MapPin size={14} /> View on globe <ArrowRight size={14} />
              </span>
            </a>
            <a href={'#/era/' + e.id}>
              <strong>
                {e.title} <ChevronRight size={17} />
              </strong>
            </a>
            <nav aria-label="Lessons in this era">
              {inEra(l.era).map((s) => (
                <a key={s.id} aria-current={s.id === l.id ? 'page' : undefined} href={pathTo(s.id)}>
                  <span>{p.done.includes(s.id) ? <Check size={14} /> : ordinal(s.index + 1)}</span>
                  {s.title}
                </a>
              ))}
            </nav>
          </div>
          <a className="link field-link" href={weekHref(which)}>
            <small>
              Workbook · Weeks {inquiry.termWeek}–{partner.termWeek}
            </small>
            <strong>{which.phase === 'field' ? 'Investigate the source' : 'Compare two cases'}</strong>
            <ArrowRight />
          </a>
          <a className="link" href={'#/lab/' + e.id}>
            <FlaskConical size={17} />
            {e.lab}
            <ArrowRight size={16} />
          </a>
          <Outside
            className="link"
            href={discussion + '/new?category=general&title=' + encodeURIComponent(l.title)}
          >
            <MessagesSquare size={17} />
            Discuss this lesson
          </Outside>
          <a className="link" href="#/glossary">
            <BookOpen size={17} /> Course glossary
          </a>
        </aside>
      </div>
    </div>
  )
}
export function Review() {
  const { p } = useStudent()
  const [session, setSession] = useState(() => due(p))
  const [index, setIndex] = useState(0)
  const [tried, setTried] = useState(false)
  const current = session[index]
  const seen = lessons.filter((l) => p.review[l.id])
  const upcoming = seen
    .filter((l) => p.review[l.id].due > Date.now())
    .sort((a, b) => p.review[a.id].due - p.review[b.id].due)
  function begin(cards: Lesson[]) {
    setSession(cards)
    setIndex(0)
    setTried(false)
  }
  return (
    <div className="shell narrow">
      <Breadcrumbs
        items={[
          ['My learning', 'library'],
          ['Review', ''],
        ]}
      />
      <Heading
        eyebrow="Retrieval practice"
        title={current ? 'Review your learning' : index ? 'Session complete' : 'Review queue'}
      >
        {current
          ? 'Recall the main argument before looking at the options.'
          : 'Answer a lesson check to start its review schedule. Correct answers come back after 1, 3, 7, 21, 60 and then 120 days. Missed questions return immediately.'}
      </Heading>
      {current ? (
        <>
          <p className="between">
            <span>
              Question {index + 1} of {session.length}
            </span>
            <a className="link" href={'#/lesson/' + current.id}>
              Revisit lesson
            </a>
          </p>
          <Checkpoint key={current.id + '-' + index} lesson={current} onAnswer={() => setTried(true)} />
          <div className="actions">
            <button
              className="btn primary"
              disabled={!tried}
              onClick={() => {
                setIndex(index + 1)
                setTried(false)
              }}
            >
              {index === session.length - 1 ? 'Finish session' : 'Next question'} <ArrowRight />
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="actions">
            {due(p).length > 0 ? (
              <button className="btn primary" onClick={() => begin(due(p))}>
                Review {due(p).length} due
              </button>
            ) : seen.length ? (
              <button className="btn primary" onClick={() => begin(seen)}>
                Practise all {seen.length} again
              </button>
            ) : (
              <Next path="lesson/reading-traces">Try the first lesson</Next>
            )}
            <a className="btn soft" href="#/library">
              My learning
            </a>
          </div>
          {upcoming.length > 0 && (
            <>
              <h2>Coming up</h2>
              {upcoming.slice(0, 8).map((l) => (
                <div key={l.id}>
                  <small>Due {new Date(p.review[l.id].due).toLocaleDateString()}</small>
                  <LessonRow lesson={l} />
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  )
}

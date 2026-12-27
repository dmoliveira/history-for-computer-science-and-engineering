import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Compass,
  Download,
  FlaskConical,
  Layers3,
  MessagesSquare,
  PencilLine,
} from 'lucide-react'
import { eras, getLesson, inEra, art, ordinal, discussion } from '../content/index.ts'
import { projectGuide } from '../content/projects.ts'
import { seminars } from '../content/seminars.ts'
import { terms, phases, nextWeek, weekHref, weeks } from '../content/schedule.ts'
import { toggle } from '../progress.ts'
import { courseHome } from '../edition.ts'
import { useStudent } from '../state.tsx'
import { Breadcrumbs, Heading, LessonRow, Notes, Outside, eraPath, Meter, Next } from '../common.tsx'
import { themes, levels, studyPath, resumeIn } from '../content/tracks.ts'
import type { Track } from '../content/tracks.ts'
const icons = [BookOpen, Code2, FlaskConical, Compass]
export function Plan({ track }: { track?: Track }) {
  const { p } = useStudent()
  const resume = nextWeek(p.weeks, p.lastWeek)
  const remaining = track && resumeIn(track, p.track === track.id ? p.last : '', p.done)
  const done = track?.ids.filter((id) => p.done.includes(id)).length ?? 0
  return (
    <div className="shell plan">
      <Heading eyebrow="Study plan" title="Choose a route">
        Follow a four-year sequence or choose a theme. Every lesson is open from day one. The routes
        share one progress record.
      </Heading>
      <nav className="path-cards" aria-label="Study routes">
        <a href="#/plan" aria-current={!track ? 'page' : undefined}>
          <Layers3 />
          Four-year plan<small>64 studies · 8 projects</small>
        </a>
        {themes.map((r, i) => {
          const Icon = icons[i]
          return (
            <a key={r.id} href={'#/plan/' + r.id} aria-current={track === r ? 'page' : undefined}>
              <Icon />
              {r.name}
              <small>{r.ids.length} studies</small>
            </a>
          )
        })}
      </nav>
      <nav className="level-routes" aria-label="Choose a level">
        <span>By level</span>
        {levels.map((r) => (
          <a key={r.id} href={'#/plan/' + r.id} aria-current={track === r ? 'page' : undefined}>
            {r.name} · {r.ids.length}
          </a>
        ))}
      </nav>
      {track ? (
        <div className="route">
          <h2>{track.name}</h2>
          <p>{track.intro}</p>
          <div className="route-summary">
            <div>
              <strong>
                {done} of {track.ids.length} complete
              </strong>
              <Meter value={done} total={track.ids.length} />
            </div>
            {remaining ? (
              <Next path={studyPath(remaining, track.id)}>
                {done || p.track === track.id ? 'Resume route' : 'Start route'}
              </Next>
            ) : (
              <Next path="review">Review lessons</Next>
            )}
          </div>
          {track.ids.map((id) => (
            <LessonRow withArt key={id} track={track.id} lesson={getLesson(id)!} />
          ))}
        </div>
      ) : (
        <>
          <div className="week-banner">
            <div>
              <small>
                Weekly workbook · {p.weeks.length} of {weeks.length} complete
              </small>
              <h2>{resume ? 'Week ' + resume.number + ' · ' + resume.title : 'Workbook complete'}</h2>
              <a className="link" href="./workbook.html">
                Print the weekly assignments <ArrowRight />
              </a>
            </div>
            {resume && (
              <a className="btn primary" href={weekHref(resume)}>
                {p.lastWeek ? 'Resume workbook' : 'Start workbook'}
                <ArrowRight />
              </a>
            )}
          </div>
          <div className="route">
            <h2>Two eras per year</h2>
            <p>
              Allow 18 study weeks per era. Read the full case, investigate a source and try the guided
              exercise in the first week. Return for a new problem that connects two histories. Try a
              solution before opening the worked response. In weeks 17 and 18, use a sample draft and a
              reader’s objection to develop your own project.
            </p>
            <p>
              Allow about 90 minutes a week. Use the evidence table to test a claim and write an argument
              in your notebook. The lesson time includes the reading and practice. For a faster start,
              take the five core lessons in each era first. Use the{' '}
              <a className="link" href="#/sources">
                source library
              </a>{' '}
              to collect readings for your bookmarked lessons. After drafting a response, compare it with
              the{' '}
              <a className="link" href="./evidence.html">
                worked source notes
              </a>
              .
            </p>
            {courseHome ? (
              <p>
                You're using the offline course. Save a backup in{' '}
                <a className="link" href="#/library">
                  My learning
                </a>{' '}
                before changing folders.
              </p>
            ) : (
              <details className="take-home">
                <summary>Study without a connection</summary>
                <p>
                  Extract the ZIP and open <strong>index.html</strong> in a desktop browser. Keep the
                  folder together. All labs, recordings and print editions are included. Reading links
                  and community discussions need internet access.
                </p>
                <p>
                  The offline course has its own notebook. Export a backup from My learning to move
                  progress between copies.
                </p>
                <a className="link" href="./epoch-offline.zip" download>
                  <Download size={18} /> Download course · ZIP, 42 MB
                </a>
              </details>
            )}
          </div>
          {[
            'Evidence & early cities',
            'Power & exchange',
            'Encounters & industry',
            'Signals & digital systems',
          ].map((name, year) => (
            <section className="year" key={name}>
              <div className="eyebrow">Year {year + 1}</div>
              <h2>{name}</h2>
              <div>
                {[year * 2, year * 2 + 1].map((i) => {
                  const e = eras[i]
                  return (
                    <div className="term" key={e.id}>
                      <a href={eraPath(i)}>
                        <img src={art(i)} loading="lazy" alt="" />
                        <div>
                          <small>
                            Term {(i % 2) + 1} · {inEra(i).filter((l) => p.done.includes(l.id)).length} /
                            8 lessons
                          </small>
                          <h3>
                            {e.title} <ArrowRight size={17} />
                          </h3>
                        </div>
                      </a>
                      <details>
                        <summary>See 18-week schedule</summary>
                        {terms[i].map((w) => (
                          <a className="week-entry" href={weekHref(w)} key={w.key}>
                            <span>
                              {p.weeks.includes(w.key) ? (
                                <Check size={16} aria-label="Complete" />
                              ) : (
                                ordinal(w.termWeek)
                              )}
                            </span>
                            <span>
                              {w.title}
                              <small>{seminars[w.key].title}</small>
                              <small>
                                {phases[w.phase]} · Course week {w.number}
                                {p.choices[w.key] !== undefined && ' · Response saved'}
                              </small>
                            </span>
                          </a>
                        ))}
                      </details>
                      <a className="link" href={'#/lab/' + e.id}>
                        <FlaskConical />
                        {e.lab}
                      </a>
                      <a className="link" href={'#/project/' + e.id}>
                        <PencilLine />
                        {e.project}
                      </a>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  )
}
export function Project({ i }: { i: number }) {
  const { p, update } = useStudent()
  const e = eras[i]
  return (
    <div className="shell narrow">
      <Breadcrumbs
        items={[
          [e.title, 'era/' + e.id],
          ['Project', ''],
        ]}
      />
      <Heading eyebrow={'Era ' + ordinal(i + 1) + ' · Capstone'} title={e.project}>
        {e.brief}
      </Heading>
      <div className="return-strip">
        <span>{projectGuide(i).title}</span>
        <a href={weekHref(terms[i][16])}>
          Week 17 · Draft <ArrowRight size={15} />
        </a>
        <a href={weekHref(terms[i][17])}>
          Week 18 · Revise <ArrowRight size={15} />
        </a>
      </div>
      <section className="steps">
        <h2>Project checklist</h2>
        {e.tasks.map((task, j) => {
          const id = e.id + '-' + j
          return (
            <label key={id}>
              <input
                type="checkbox"
                checked={p.tasks.includes(id)}
                onChange={() => update((s) => ({ ...s, tasks: toggle(s.tasks, id) }))}
              />
              <span>
                <strong>{['Investigate', 'Build', 'Review and revise'][j]}</strong>
                {task}
              </span>
            </label>
          )
        })}
      </section>
      <Notes
        id={'project-' + e.id}
        label="Project notebook"
        hint="Keep your sources, working assumptions, decisions and revision notes here."
      />
      <section className="insight">
        <h2>Before you share</h2>
        <p>
          Can a reader trace each claim to evidence? Label estimates, name a missing perspective and show
          how a counterexample changed your work. Remove personal details from anything you share.
        </p>
      </section>
      <p className="lede">{e.bridge}</p>
      <div className="actions">
        <Outside
          className="btn primary"
          href={discussion + '/new?category=show-and-tell&title=' + encodeURIComponent(e.project)}
        >
          <MessagesSquare />
          Share your project
        </Outside>
        <a className="btn soft" href="#/plan">
          Study plan
        </a>
        {i < 7 && (
          <a className="link" href={eraPath(i + 1)}>
            Next era <ArrowRight size={17} />
          </a>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Compass,
  FlaskConical,
  Layers3,
  MessagesSquare,
  PencilLine,
} from 'lucide-react'
import { eras, getLesson, inEra, art, ordinal, discussion } from '../content/index.ts'
import { terms, phases, nextWeek, weekHref, weeks } from '../content/schedule.ts'
import { toggle } from '../progress.ts'
import { useStudent } from '../state.tsx'
import { Breadcrumbs, Heading, LessonRow, Notes, Outside, eraPath } from '../common.tsx'
export const paths = [
  {
    name: 'How to study history',
    icon: BookOpen,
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
    name: 'Computing & information',
    icon: Code2,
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
    name: 'Engineering & infrastructure',
    icon: FlaskConical,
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
    name: 'Power & society',
    icon: Compass,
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
export function Plan() {
  const [path, setPath] = useState(-1)
  const { p } = useStudent()
  const resume = nextWeek(p.weeks, p.lastWeek)
  return (
    <div className="shell plan">
      <Heading eyebrow="Study plan" title="Choose a route">
        Follow a four-year sequence or choose a theme. Every lesson is open from day one. The routes
        share one progress record.
      </Heading>
      <nav className="path-cards" aria-label="Study routes">
        <button aria-pressed={path === -1} onClick={() => setPath(-1)}>
          <Layers3 />
          Four-year plan<small>64 studies · 8 projects</small>
        </button>
        {paths.map((r, i) => (
          <button key={r.name} aria-pressed={path === i} onClick={() => setPath(i)}>
            <r.icon />
            {r.name}
            <small>{r.ids.length} studies</small>
          </button>
        ))}
      </nav>
      {path >= 0 ? (
        <div className="route">
          <h2>{paths[path].name}</h2>
          <p>{paths[path].intro}</p>
          {paths[path].ids.map((id) => (
            <LessonRow withArt key={id} lesson={getLesson(id)!} />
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
              Allow 18 study weeks per era. Spend the first week of each pair reading a lesson and
              investigating a linked source. The next week, recall the argument, compare it with a second
              case and revise your answer. Use the era lab to test a prediction. Spend weeks 17 and 18
              developing and presenting the capstone.
            </p>
            <p>
              Plan for about an hour a week, including independent reading. The time shown on each lesson
              covers the short on-site activity. For a faster start, take the five core lessons in each
              era first.
            </p>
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
                              <small>
                                {phases[w.phase]} · Course week {w.number}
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
        <span>Project workbook</span>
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

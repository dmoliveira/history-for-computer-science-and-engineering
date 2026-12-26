import { lazy, Suspense, useState } from 'react'
import type { ComponentType } from 'react'
import { ArrowRight, Box, Check, CheckCircle2, FlaskConical, RotateCcw } from 'lucide-react'
import { eras, getLesson, labLessons, ordinal } from '../content/index.ts'
import { Breadcrumbs, Heading, Next, Notes } from '../common.tsx'
import { useStudent } from '../state.tsx'
import { toggle } from '../progress.ts'
import './labs.css'

const exercises = [
  [
    'Remove the upper deposits in order. Which find came first? What happens to your argument when you reveal the pit?',
    'In undisturbed deposits the lowest layer was laid down first. The pit cuts those deposits, so something at its base can be younger than the material beside it.',
    'All layers, finds and events are fictional. The section is schematic and depth alone is not a calendar date.',
  ],
  [
    'Supply 20 households with four units each while reserving 25 units for next year. Increase spoilage to 20%. Can you still do it with 120 starting units?',
    'After losing 24 units, 96 remain. Setting aside 25 leaves 71, nine short. Start with at least 132 if losses are rounded up.',
    'The ledger uses invented whole measures. It leaves out distribution costs, changing needs and unequal access.',
  ],
  [
    'Use a rounded 12 m fall over 50 km. How much would a 200 m segment descend at that average gradient? Inspect the arch in exploded view.',
    'The mean fall is 24 cm per kilometre. A 200 m segment at that gradient loses 4.8 cm. The keystone closes the wedge-shaped ring.',
    'A teaching model inspired by Roman construction. The arcade and the slope diagram use different scales. The site guide rounds the mean to 25 cm/km. This exercise uses 24 cm/km. Local slopes vary. Flow and structural loads are not simulated.',
  ],
  [
    'Find the quickest open route. Close the central crossing. Can you keep trade moving, and how much longer does the journey take?',
    'The journey through the well takes six days. Without that crossing the north route takes nine days. Link loss adds three days even with a detour.',
    'This is a fictional route network with fixed, two-way travel times. Real routes depend on the season, politics, supplies and safety.',
  ],
  [
    'Find the smallest print run that beats copying with the initial costs. Double setup time. What changes?',
    'At 20 hours of setup, printing first wins at six copies. At 40 hours it needs twelve. A large run can recover a higher fixed cost.',
    'The rates are illustrative, not measurements from a named workshop. The model excludes demand, distribution and corrections.',
  ],
  [
    'Create a diagonal motif. Change one hole in the third card. Which threads change when you repeat the chain?',
    'A chosen column changes on row 3, again on row 11 and, with three repeats, on row 19. In this model each hole lifts one thread at that position.',
    'This model shows selection only. Thread groups, bindings, tension and shuttle movement vary on historical looms.',
  ],
  [
    'Compare S and EEE at the same speed. Both contain three dots. How many time units does each occupy?',
    'S lasts five units. EEE lasts nine. The gaps between letters last three units instead of one.',
    'This uses international Morse timing for letters A–Z and digits, with one space between words. It does not recreate the original American code.',
  ],
  [
    'Send the four packets in parallel. Step forward and watch the receiver. Which packet holds up delivery? Try a retry.',
    'The first packet on the slow path arrives after packet 2. The receiver has to hold 2 until 1 arrives. A retry can increase that delay while other packets wait.',
    'This simplified store-and-forward example uses integer ticks and an ordered receiver. TCP congestion control and network overhead are omitted.',
  ],
]
const modules = import.meta.glob<{ default: ComponentType }>('./experiments/*.tsx')
const experiments = eras.map((e) => lazy(modules['./experiments/' + e.id + '.tsx']))
export default function Labs({ i }: { i: number }) {
  const [version, reset] = useState(0)
  const { p, update, notice } = useStudent()
  if (i === -1)
    return (
      <div className="shell">
        <Heading eyebrow="Interactive labs" title="Learn by experimenting">
          Predict an outcome, change one variable and compare your result with the historical evidence.
          Every model explains its assumptions.
        </Heading>
        <div className="labs-grid">
          {eras.map((e, j) => (
            <a className="lab-card" href={'#/lab/' + e.id} key={e.id}>
              <img src={'./labs/' + e.id + '.jpg'} alt="" loading="lazy" className={'preview-' + e.id} />
              <div>
                <small>
                  {j === 2 ? <Box size={16} /> : <FlaskConical size={16} />} Era {ordinal(j + 1)} ·{' '}
                  {j === 2 ? '3D model' : 'Interactive'}
                </small>
                <h2>{e.lab}</h2>
                <p>{e.labIntro}</p>
                <span className="link">
                  {p.labs.includes(e.id) ? (
                    <>
                      <CheckCircle2 /> Completed
                    </>
                  ) : (
                    'Open lab'
                  )}{' '}
                  <ArrowRight />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    )
  const e = eras[i],
    Experiment = experiments[i],
    l = getLesson(labLessons[i])!
  const [task, solution, limits] = exercises[i]
  const done = p.labs.includes(e.id)
  return (
    <div className="shell lab">
      <Breadcrumbs
        items={[
          ['Labs', 'labs'],
          [e.title, 'era/' + e.id],
          [e.lab, ''],
        ]}
      />
      <div className="between">
        <h1>{e.lab}</h1>
        <button className="btn soft" onClick={() => reset((v) => v + 1)}>
          <RotateCcw />
          Reset lab
        </button>
      </div>
      <p className="lede">{task}</p>
      <div className="experiment">
        <h2 className="visually-hidden">Interactive model</h2>
        <Suspense fallback={<div role="status">Loading the model…</div>}>
          <Experiment key={version} />
        </Suspense>
      </div>
      <p className="limits">
        <strong>Model limits.</strong> {limits}
      </p>
      <div className="columns">
        <section>
          <h2>Lab notebook</h2>
          <Notes
            id={'lab-' + e.id}
            label="Prediction, result and revision"
            hint="What did you predict? Which input did you change? What would you need to test this against historical evidence?"
          />
          <details className="example">
            <summary>Compare your result</summary>
            <p>{solution}</p>
          </details>
          <button
            type="button"
            className={'btn ' + (done ? 'success' : 'primary')}
            aria-pressed={done}
            onClick={() => {
              update((state) => ({ ...state, labs: toggle(state.labs, e.id) }))
              notice(done ? 'Lab reopened' : 'Lab complete')
            }}
          >
            {done ? <CheckCircle2 /> : <Check />}
            {done ? 'Lab completed · undo' : 'Mark lab complete'}
          </button>
        </section>
        <aside className="side">
          <a className="feature" href={'#/lesson/' + l.id}>
            <small>Related lesson</small>
            <h3>{l.title}</h3>
            <p>{l.lead}</p>
            <span>
              Read lesson <ArrowRight />
            </span>
          </a>
          <Next path={i < 7 ? 'lab/' + eras[i + 1].id : 'labs'}>{i < 7 ? 'Next lab' : 'All labs'}</Next>
        </aside>
      </div>
    </div>
  )
}

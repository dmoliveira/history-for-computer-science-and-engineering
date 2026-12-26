import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Captions,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  FlaskConical,
  Grid2X2,
  History,
  Layers3,
  List,
  MapPin,
  Play,
  Plus,
  RotateCcw,
  Search,
  ScanSearch,
  X,
} from 'lucide-react'
import { art, eras, films, inEra, lessons, ordinal, transcripts } from '../content/index.ts'
import { lessonText, normalise } from '../content/references.ts'
import { exhibits, archivePath, archiveImage } from '../content/archive.ts'
import { captionURL } from '../edition.ts'
import { studyPath } from '../content/tracks.ts'
import { due, nextStudy } from '../progress.ts'
import { useStudent } from '../state.tsx'
import { AudioIntro, Breadcrumbs, Heading, LessonRow, Meter, Modal, Next, eraPath } from '../common.tsx'

const places = [
  {
    name: 'The water channel',
    text: 'The channel at the top carried spring water towards Nîmes by gravity. The 50-kilometre route averaged about 25 centimetres of fall per kilometre.',
    path: 'lab/empires',
    action: 'Test the slope',
  },
  {
    name: 'Stone arches',
    text: 'Three tiers of arches support the channel across the Gardon valley. Stone wedges transfer the load towards each pier.',
    path: 'lesson/aqueduct',
    action: 'Read the case',
  },
]
function Cover() {
  const { p } = useStudent()
  const next = nextStudy(p)
  const [point, setPoint] = useState(-1)
  const [video, showVideo] = useState(false)
  const hasStarted = Boolean(p.last || p.done.length)
  const place = places[point]
  useEffect(() => {
    if (point < 0) return
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') setPoint(-1)
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [point])
  return (
    <section className="cover" aria-label="Introduction">
      <div className="illustration">
        <img
          src="./art/aqueduct.webp"
          fetchPriority="high"
          alt="Illustration inspired by the three tiers of the Pont du Gard crossing a river in Roman Gaul."
        />
        {places.map((spot, i) => (
          <button
            key={i}
            title={spot.name}
            className={'pin pin-' + i}
            aria-label={'Explore ' + spot.name.toLowerCase()}
            aria-expanded={i === point}
            onClick={() => setPoint(i === point ? -1 : i)}
          >
            {i === point ? <X /> : <Plus />}
          </button>
        ))}
        {place && (
          <div className={'map-note note-' + point}>
            <div className="between">
              <strong>{place.name}</strong>
              <button className="icon-btn" onClick={() => setPoint(-1)} aria-label="Close detail">
                <X size={16} />
              </button>
            </div>
            <p>{place.text}</p>
            <a className="link" href={'#/' + place.path}>
              {place.action}
              <ArrowRight size={16} />
            </a>
          </div>
        )}
        <a href="#/lesson/aqueduct" className="plate-caption">
          <MapPin size={16} /> Pont du Gard <span>·</span> 1st century CE <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="shell cover-inner">
        <div className="eyebrow">
          World history <i /> CS &amp; Engineering
        </div>
        <h1>
          A history of
          <br />
          human <em>ingenuity.</em>
        </h1>
        <p>
          From stone tools to computer networks, explore how people, ideas and inventions shaped our
          world.
        </p>
        <div className="actions">
          <Next path={next ? studyPath(next.id, p.track) : 'review'}>
            {next ? (hasStarted ? 'Continue learning' : 'Start learning') : 'Review lessons'}
          </Next>
          <button className="watch" onClick={() => showVideo(true)}>
            <span className="play">
              <Play fill="currentColor" size={14} />
            </span>
            Watch intro <small>0:41</small>
          </button>
        </div>
      </div>
      {video && (
        <Modal title="How water crossed a valley" close={() => showVideo(false)} large>
          <Film id="intro" auto />
        </Modal>
      )}
    </section>
  )
}
function EraCard({ i }: { i: number }) {
  const { p } = useStudent()
  const e = eras[i]
  const done = inEra(i).filter((l) => p.done.includes(l.id)).length
  return (
    <a className="era-card" href={eraPath(i)}>
      <div className="plate">
        <img alt="" src={art(i)} width="560" height="315" loading={i < 4 ? 'eager' : 'lazy'} />
        <span>{ordinal(i + 1)}</span>
      </div>
      <div className="era-caption">
        <div className="between">
          <h3>{e.title}</h3>
          <ArrowUpRight className="arrow" size={20} />
        </div>
        <div className="between">
          <span>{e.span}</span>
          <span>
            {done === 8 ? (
              <>
                <Check size={16} /> Complete
              </>
            ) : done ? (
              done + ' / 8 done'
            ) : (
              '8 lessons'
            )}
          </span>
        </div>
        {done > 0 && <Meter value={done} />}
      </div>
    </a>
  )
}
const index = new Map(
  lessons.map((l) => [l.id, normalise([l.title, eras[l.era].title, lessonText(l)].join(' '))]),
)

function Results({ filter, query }: { filter: string; query: string }) {
  const words = normalise(query).split(/\s+/)
  const visible = lessons.filter(
    (l) =>
      (filter === 'All levels' || l.level === filter) &&
      words.every((w) => index.get(l.id)!.includes(w)),
  )
  return (
    <div className="results">
      {eras.map((e, i) => {
        const group = visible.filter((l) => l.era === i)
        if (!group.length) return null
        return (
          <section key={i}>
            <h2>
              <a href={eraPath(i)}>
                {ordinal(i + 1)} · {e.title} <ChevronRight size={20} />
              </a>
            </h2>
            {group.map((l) => (
              <LessonRow key={l.id} track={filter.toLowerCase()} lesson={l} />
            ))}
          </section>
        )
      })}
      {visible.length === 0 && (
        <p role="status">No lessons match this combination. Try another topic or choose all levels.</p>
      )}
    </div>
  )
}
export function Explore({ list }: { list: boolean }) {
  const [level, setLevel] = useState('All levels')
  const [query, setQuery] = useState('')
  const { p } = useStudent()
  const current = nextStudy(p)
  const reviews = due(p).length
  return (
    <>
      {!list && <Cover />}
      <div className="shell explore">
        {p.last && (
          <aside className="return-strip">
            <span>
              <History size={19} /> {current ? 'Up next' : 'Course complete'}
            </span>
            <a href={current ? '#/' + studyPath(current.id, p.track) : '#/library'}>
              {current?.title ?? 'See your progress'}
              <ArrowRight size={17} />
            </a>
            {reviews > 0 && (
              <a href="#/review">
                <RotateCcw size={15} />
                {reviews} due for review
              </a>
            )}
          </aside>
        )}
        <div className="between section-head">
          <div>
            {list ? <h1>All lessons</h1> : <h2>Explore by era</h2>}
            <p>
              {list ? 'Browse the course by topic, region or level.' : '8 eras'}
              {!list && (
                <>
                  <i />
                  64 lessons
                  <i />8 interactive labs
                </>
              )}
            </p>
          </div>
          <div className="switch" aria-label="Browse format">
            <a href="#/" aria-current={!list ? 'page' : undefined}>
              <Grid2X2 size={17} />
              Eras
            </a>
            <a href="#/lessons" aria-current={list ? 'page' : undefined}>
              <List size={19} />
              Lessons
            </a>
          </div>
        </div>
        {list ? (
          <>
            <div className="filters">
              <label className="find">
                <Search />
                <input
                  type="search"
                  placeholder="Search all lessons"
                  aria-label="Search all lessons"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <label className="select">
                <select aria-label="Level" value={level} onChange={(e) => setLevel(e.target.value)}>
                  {['All levels', 'Core', 'Advanced'].map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <ChevronDown size={15} />
              </label>
            </div>
            <Results filter={level} query={query} />
          </>
        ) : (
          <div className="era-grid">
            {eras.map((e, i) => (
              <EraCard key={e.id} i={i} />
            ))}
          </div>
        )}
        <h2 className="visually-hidden">More ways to learn</h2>
        <section className="next-choices">
          {[
            [Compass, 'Study plan', 'Set your pace with a four-year route or follow one theme.', 'plan'],
            [
              FlaskConical,
              'Interactive labs',
              'Build an aqueduct, encode a message or test a network.',
              'labs',
            ],
            [
              Play,
              'Audio & video',
              'Listen to each era and watch three animated explanations.',
              'media',
            ],
            [
              ScanSearch,
              'Visual archive',
              'Examine photographs of tools, records and people at work.',
              'archive',
            ],
          ].map(([Icon, title, description, path]) => {
            const Symbol = Icon as typeof Compass
            return (
              <a key={String(path)} href={'#/' + path}>
                <Symbol size={26} />
                <h3>
                  {String(title)} <ArrowRight size={18} />
                </h3>
                <p>{String(description)}</p>
              </a>
            )
          })}
        </section>
      </div>
    </>
  )
}

export function Era({ i }: { i: number }) {
  const { p } = useStudent()
  const e = eras[i],
    all = inEra(i)
  const count = all.filter((l) => p.done.includes(l.id)).length
  const next = all.find((l) => !p.done.includes(l.id))
  return (
    <div className="shell">
      <Breadcrumbs items={[[e.title, '']]} />
      <div className="chapter">
        <div>
          <div className="eyebrow">
            Era {ordinal(i + 1)} <i /> {e.span}
          </div>
          <h1>{e.title}</h1>
          <p className="lede">{e.intro}</p>
          <Next path={next ? 'lesson/' + next.id : 'project/' + e.id}>
            {next ? (count ? 'Continue era' : 'Start era') : 'Open project'}
          </Next>
        </div>
        <img src={art(i)} alt={e.alt} />
      </div>
      <div className="columns">
        <section className="studies">
          <div className="between">
            <h2>Lessons</h2>
            <span className="muted">{count} of 8 complete</span>
          </div>
          <Meter value={count} />
          {all.map((l) => (
            <LessonRow key={l.id} lesson={l} />
          ))}
          <div className="split-links">
            {i > 0 && <a href={eraPath(i - 1)}>← {eras[i - 1].title}</a>}
            {i < 7 && <a href={eraPath(i + 1)}>{eras[i + 1].title} →</a>}
          </div>
        </section>
        <aside className="side">
          <AudioIntro id={e.id} />
          <a className="archive-jump" href={archivePath(exhibits[i])}>
            <img loading="lazy" alt="" src={archiveImage(exhibits[i].images[0], true)} />
            <span>
              <small>Visual archive</small>
              <strong>{exhibits[i].title}</strong>
            </span>
            <ArrowRight size={17} />
          </a>
          <a className="feature" href={'#/lab/' + e.id}>
            <FlaskConical />
            <small>Interactive lab</small>
            <h3>{e.lab}</h3>
            <p>{e.labIntro}</p>
            <span>
              Open lab <ArrowRight />
            </span>
          </a>
          <a className="feature" href={'#/project/' + e.id}>
            <Layers3 />
            <small>Capstone</small>
            <h3>{e.project}</h3>
            <span>
              View project <ArrowRight />
            </span>
          </a>
        </aside>
      </div>
    </div>
  )
}
export function Film({ id, auto = false }: { id: string; auto?: boolean }) {
  const item = films.find((v) => v.id === id)!
  const path = './media/' + id
  const video = useRef<HTMLVideoElement>(null)
  const [captions, showCaptions] = useState(false)
  // A browser may choose to leave even the default track disabled. Keep this
  // keyboard-accessible control in sync with the native player and its preferences.
  useEffect(() => {
    const el = video.current!
    const sync = () => showCaptions(el.textTracks[0]?.mode === 'showing')
    el.textTracks.addEventListener('change', sync)
    el.addEventListener('loadedmetadata', sync)
    sync()
    return () => {
      el.textTracks.removeEventListener('change', sync)
      el.removeEventListener('loadedmetadata', sync)
    }
  }, [id])
  function toggleCaptions() {
    const track = video.current?.textTracks[0]
    if (!track) return
    track.mode = track.mode === 'showing' ? 'disabled' : 'showing'
    showCaptions(track.mode === 'showing')
  }
  return (
    <div className="film">
      <video
        ref={video}
        key={id}
        controls
        playsInline
        autoPlay={auto}
        preload="none"
        poster={path + '.webp'}
        aria-label={item.title}
      >
        <source src={path + '.mp4'} type="video/mp4" />
        <track src={captionURL(id)} kind="captions" srcLang="en" label="English" default />
      </video>
      <button
        type="button"
        className="link caption-control"
        aria-label="English captions"
        aria-pressed={captions}
        onClick={toggleCaptions}
      >
        <Captions size={19} /> English captions · {captions ? 'On' : 'Off'}
      </button>
      <p>{item.description}</p>
      <details>
        <summary>Read transcript</summary>
        <p>{transcripts[id]}</p>
      </details>
      <a className="link" href={'#/lesson/' + item.lesson}>
        <BookOpen size={17} /> Read the lesson <ArrowRight size={16} />
      </a>
    </div>
  )
}
export function Media() {
  const [clip, setClip] = useState('')
  const film = films.find((i) => i.id === clip)
  return (
    <div className="shell">
      <Heading title="Audio & video" eyebrow="Media library">
        Watch a mechanism in motion or listen to a question from each era. All recordings have
        transcripts.
      </Heading>
      <h2>Watch a short film</h2>
      <div className="film-grid">
        {films.map((f) => (
          <button className="feature" key={f.id} onClick={() => setClip(f.id)}>
            <img src={'./media/' + f.id + '.webp'} alt="" />
            <small>
              <Play size={16} /> {f.duration}
            </small>
            <h3>{f.title}</h3>
          </button>
        ))}
      </div>
      {film && (
        <Modal title={film.title} close={() => setClip('')} large>
          <Film id={film.id} auto />
        </Modal>
      )}
      <h2>Listen by era</h2>
      <div className="audio-grid">
        {eras.map((e, i) => (
          <section key={e.id}>
            <a href={eraPath(i)}>
              <h3>
                {ordinal(i + 1)} · {e.title} <ArrowUpRight size={16} />
              </h3>
            </a>
            <AudioIntro id={e.id} preview />
          </section>
        ))}
      </div>
    </div>
  )
}

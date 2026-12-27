import { createRoot } from 'react-dom/client'
import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  Compass,
  Heart,
  Menu,
  Search,
  X,
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/source-serif-4/standard.css'
import '@fontsource-variable/source-serif-4/standard-italic.css'
import './styles.css'
import './views.css'
import { eras, getLesson, lessons, repo, donate } from './content/index.ts'
import { courseHome } from './edition.ts'
import { normalise as norm, lessonText } from './content/references.ts'
import { terms } from './content/glossary.ts'
import { exhibits, exhibitFor } from './content/archive.ts'
import { getTrack, trackFor, tracks } from './content/tracks.ts'
import { seminars, seminarText } from './content/seminars.ts'
import { weekFromId, weeks } from './content/schedule.ts'
import { StudentProvider, useStudent } from './state.tsx'
import { Brand, Modal, Next, Outside } from './common.tsx'
import { Explore, Era, Media } from './views/Explore.tsx'
import { Study, Review } from './views/Study.tsx'
import { Plan, Project } from './views/Plan.tsx'
import { Library } from './views/Library.tsx'
import { Community, Glossary } from './views/Reference.tsx'

const Sources = lazy(() => import('./views/Sources.tsx'))
const Archive = lazy(() => import('./views/Archive.tsx'))
const Workbook = lazy(() => import('./views/Week.tsx'))
const Timeline = lazy(() => import('./views/Timeline.tsx'))
const Labs = lazy(() => import('./labs/Labs.tsx'))
const nav = [
  ['', 'Explore'],
  ['timeline', 'Timeline'],
  ['labs', 'Labs'],
  ['plan', 'Study plan'],
  ['community', 'Community'],
]
const other = [
  ['lessons', 'All lessons'],
  ['media', 'Audio & video'],
  ['archive', 'Visual archive'],
  ['sources', 'Source library'],
  ['glossary', 'Glossary'],
  ['library', 'My learning'],
  ['review', 'Review queue'],
]
const searchLinks = [
  {
    label: 'Weekly workbook',
    href: 'week/1',
    kind: 'Study plan',
    details: '144 weeks assignments source investigations comparisons calendar schedule',
  },
  ...lessons.map((l) => ({
    label: l.title,
    href: 'lesson/' + l.id,
    kind: l.level + ' · ' + l.place,
    details: lessonText(l),
  })),
  ...weeks
    .filter((w) => w.phase !== 'field')
    .map((w) => ({
      label: seminars[w.key].title,
      href: 'week/' + w.number,
      kind: 'Week ' + w.number + ' · ' + w.title,
      details: seminarText(seminars[w.key]).join(' '),
    })),
  ...tracks.map((track) => ({
    label: track.name,
    href: 'plan/' + track.id,
    kind: 'Study route',
    details: track.intro,
  })),
  ...exhibits.map((item) => ({
    label: item.title,
    href: 'archive/' + item.lesson,
    kind: 'Visual archive',
    details: [item.where, item.date, item.medium, item.source, item.scope].join(' '),
  })),
  ...eras.flatMap((e) => [
    { label: e.title, href: 'era/' + e.id, kind: 'Era', details: e.intro },
    { label: e.lab, href: 'lab/' + e.id, kind: 'Lab', details: e.labIntro },
    { label: e.project, href: 'project/' + e.id, kind: 'Project', details: e.brief },
  ]),
  ...[...nav, ...other].map(([href, label]) => ({ label, href, kind: 'Page', details: '' })),
  ...terms.map(([term, definition, id]) => ({
    label: term,
    href: 'lesson/' + id,
    kind: 'Example from the glossary',
    details: definition,
  })),
]
function Finder({ close }: { close: () => void }) {
  const [q, set] = useState('')
  const query = norm(q)
  const words = query.split(/\s+/)
  const results = query
    ? searchLinks
        .map((row) => {
          const name = norm(row.label)
          const hay = name + ' ' + norm(row.kind + ' ' + row.details)
          const rank = name.includes(query) ? 0 : words.every((w) => hay.includes(w)) ? 1 : 2
          return { ...row, rank }
        })
        .filter((row) => row.rank < 2)
        .sort((a, b) => a.rank - b.rank)
    : searchLinks.filter((row) =>
        [
          'lesson/reading-traces',
          'lab/empires',
          'timeline',
          'lesson/loom',
          'media',
          'archive',
          'sources',
          'glossary',
        ].includes(row.href),
      )
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    input.current?.focus()
  }, [])
  return (
    <Modal title="Search Epoch" close={close}>
      <div className="find">
        <Search />
        <input
          type="search"
          aria-label="Find a lesson, source, lab or project"
          ref={input}
          placeholder="Search lessons, weeks, labs, sources…"
          value={q}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) {
              location.hash = '/' + results[0].href
              close()
            }
          }}
        />
      </div>
      <p className="muted" role="status">
        {query ? results.length + ' results' : 'Suggested starting points'}
      </p>
      <div className="options search-results">
        {results.map((row) => (
          <a key={row.kind + row.label} href={'#/' + row.href} onClick={close}>
            <div>
              <strong>{row.label}</strong>
              <small>{row.kind}</small>
            </div>
            <ChevronRight size={18} />
          </a>
        ))}
      </div>
      {!results.length && <p>Try a shorter term such as “river”, “trade” or “computer”.</p>}
    </Modal>
  )
}
function Header({ page }: { page: string }) {
  const [search, showSearch] = useState(false)
  const [menu, showMenu] = useState(false)
  const { p } = useStudent()
  const current = ['era', 'lesson', 'lessons', 'archive'].includes(page)
    ? ''
    : page === 'lab'
      ? 'labs'
      : page === 'project' || page === 'week'
        ? 'plan'
        : page
  useLayoutEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.defaultPrevented) return
      if (e.key === 'Escape') showMenu(false)
      if (
        document.querySelector('dialog[open]') ||
        /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName)
      )
        return
      if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        e.preventDefault()
        showMenu(false)
        showSearch(true)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  const links = (items: string[][]) =>
    items.map(([href, title]) => (
      <a
        href={'#/' + href}
        key={href}
        aria-current={current === href ? 'page' : undefined}
        onClick={() => showMenu(false)}
      >
        {title}
      </a>
    ))
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="shell mast">
          <Brand />
          <nav className="desktop" aria-label="Main">
            {links(nav)}
          </nav>
          <div className="tools">
            <button
              className="icon-btn search-toggle"
              title="Search (/)"
              aria-label="Search"
              onClick={() => {
                showMenu(false)
                showSearch(true)
              }}
            >
              <Search />
            </button>
            <a
              className="icon-btn top-save"
              title="Bookmarks"
              aria-label="Bookmarks"
              href="#/library/saved"
            >
              <Bookmark />
            </a>
            <a
              href="#/library"
              className="my-learning"
              aria-label={'My learning · ' + p.done.length + ' of 64 complete'}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity=".28"
                  strokeWidth="3"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  pathLength="64"
                  strokeDasharray={p.done.length + ' 64'}
                  transform="rotate(-90 12 12)"
                />
                {p.done.length === 64 ? (
                  <Check size={14} x="5" y="5" />
                ) : (
                  <circle cx="12" cy="3" r="1.5" fill="currentColor" />
                )}
              </svg>
              My learning
            </a>
            <button
              className="icon-btn burger"
              aria-expanded={menu}
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              onClick={() => showMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Navigation">
            {links([...nav, ...other])}
          </nav>
        )}
      </header>
      {search && <Finder close={() => showSearch(false)} />}
    </>
  )
}
function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="foot-top">
          <div>
            <Brand />
            <p>
              World history for computer science
              <br /> and engineering students.
            </p>
          </div>
          <div>
            <strong>Explore</strong>
            <a href="#/lessons">All lessons</a>
            <a href="#/timeline">Timeline & globe</a>
            <a href="#/labs">Interactive labs</a>
          </div>
          <div>
            <strong>Resources</strong>
            <a href="#/media">Audio & video</a>
            <a href="#/archive">Visual archive</a>
            <a href="#/sources">Source library</a>
            <a href="#/glossary">Glossary</a>
            <a href="./reader.html">Print edition</a>
            {courseHome ? (
              <Outside href={courseHome}>Online course</Outside>
            ) : (
              <a href="./epoch-offline.zip" download>
                Offline course · ZIP
              </a>
            )}
          </div>
          <div>
            <strong>Participate</strong>
            <a href="#/community">Community</a>
            <Outside href={repo}>GitHub</Outside>
            <Outside href={donate} className="support">
              <Heart size={15} />
              Support Epoch
            </Outside>
          </div>
        </div>
        <div className="foot-line">
          <span>
            © 2026 dmoliveira · Free and open source · <a href="./licenses.txt">Licences</a>
          </span>
          <span>
            Cover and era artwork are interpretations.{' '}
            <a href={repo + '/blob/main/docs/illustrations.md'}>Art credits</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
function route() {
  const [page = '', id = '', slug = ''] = window.location.hash.replace(/^#\/?/, '').split('/')
  return { page, id, slug, routeKey: page + '/' + id + '/' + slug }
}
type Route = ReturnType<typeof route>
function Page({ page, id, slug }: Route) {
  const i = eras.findIndex((e) => e.id === id)
  const lesson = getLesson(id)
  if (page === '') return <Explore list={false} />
  if (page === 'lessons') return <Explore list />
  if (page === 'era' && i !== -1) return <Era i={i} />
  if (page === 'lesson' && lesson) return <Study l={lesson} track={trackFor(id, slug)} />
  if (page === 'archive' && (!id || exhibitFor(id))) return <Archive item={exhibitFor(id)} />
  if (page === 'sources' && (!id || lesson || id === 'saved'))
    return <Sources lesson={lesson} savedOnly={id === 'saved'} />
  if (page === 'timeline') return <Timeline initial={id} />
  if (page === 'labs' || (page === 'lab' && i !== -1)) return <Labs i={page === 'lab' ? i : -1} />
  if (page === 'plan' && (!id || getTrack(id))) return <Plan track={getTrack(id)} />
  if (page === 'week' && weekFromId(id)) return <Workbook w={weekFromId(id)!} />
  if (page === 'project' && i !== -1) return <Project i={i} />
  if (page === 'community') return <Community />
  if (page === 'library') return <Library section={id} />
  if (page === 'review') return <Review />
  if (page === 'media') return <Media />
  if (page === 'glossary') return <Glossary />
  return (
    <div className="shell narrow missing">
      <Compass />
      <h1>Page not found</h1>
      <Next path="">Explore all eras</Next>
    </div>
  )
}
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <div className="shell narrow missing">
        <BookOpen />
        <h1>This page couldn’t load.</h1>
        <p>
          Check your connection and refresh, or use the <a href="./reader.html">print edition</a>.
        </p>
        <button className="btn primary" onClick={() => location.reload()}>
          Reload <ArrowRight />
        </button>
      </div>
    ) : (
      this.props.children
    )
  }
}
function App() {
  const [current, go] = useState(route)
  useEffect(() => {
    function change() {
      go(route())
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  useEffect(() => {
    const { page, id } = current
    const e = eras.find((e) => e.id === id)
    const name =
      page === 'sources' && id && getLesson(id)
        ? 'Sources · ' + getLesson(id)!.title
        : page === 'plan' && id
          ? getTrack(id)?.name
          : page === 'archive' && id
            ? exhibitFor(id)?.title
            : page === 'week' && weekFromId(id)
              ? 'Week ' + id + ' · ' + weekFromId(id)!.title
              : page === 'lesson'
                ? getLesson(id)?.title
                : page === 'era'
                  ? e?.title
                  : page === 'project'
                    ? e?.project
                    : page === 'lab'
                      ? e?.lab
                      : [...nav, ...other].find(([path]) => path === page)?.[1]
    document.title = page
      ? (name ?? 'Explore') + ' · Epoch'
      : 'Epoch · World history for CS and engineering'
    if (!first.current) main.current?.focus({ preventScroll: true })
    first.current = false
    window.scrollTo(0, 0)
  }, [current])
  return (
    <StudentProvider>
      <Header key={current.routeKey} page={current.page} />
      <main ref={main} id="main" tabIndex={-1}>
        <Boundary key={current.routeKey}>
          <Suspense
            fallback={
              <div className="shell loading" role="status">
                Loading…
              </div>
            }
          >
            <Page {...current} />
          </Suspense>
        </Boundary>
      </main>
      <Footer />
    </StudentProvider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

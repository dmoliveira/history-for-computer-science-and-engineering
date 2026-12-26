import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, Download, Search } from 'lucide-react'
import { eras, lessons, ordinal } from '../content/index.ts'
import type { Lesson } from '../content/types.ts'
import { findWorks, kinds, readingList } from '../content/references.ts'
import { Heading, Outside } from '../common.tsx'
import { useStudent } from '../state.tsx'
import { download } from '../edition.ts'
import { CopyReference } from './Readings.tsx'

const initial = { query: '', era: '', kind: '', saved: false, page: 0 }
const pageSize = 12

function Guide() {
  return (
    <details className="cite-guide">
      <summary>How to read and cite these sources</summary>
      <p>
        First write the claim you want to test. Find the passage, figure or object that bears on it.
        Would a different translation, sample or date change your answer? These labels describe what you
        can study at each link.
      </p>
      <dl>
        {Object.entries(kinds).map(([kind, description]) => (
          <div key={kind}>
            <dt>{kind}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
      <p>
        <strong>Copy reference</strong> gives a short label and link. Cite the version you actually used.
        Record the creator, full title, publication date, collection or edition, page or object number,
        URL and date accessed. Credit a translator when relevant.
      </p>
      <p>
        External links open in a new tab and need internet access. Some lead to a scan, an abstract or an
        interactive chart. Cite only what you could inspect.
      </p>
      <p>
        <strong>Try a citation.</strong> In the{' '}
        <a className="link" href="#/lesson/census">
          1890 census case
        </a>
        , follow the reference for the second paragraph. Find inquiry B and explain what the second
        family’s schedule should say. Include enough detail for a classmate to check your answer. Then{' '}
        <a className="link" href="./evidence.html#census">
          compare the worked note
        </a>
        .
      </p>
    </details>
  )
}

export default function Sources({
  lesson,
  savedOnly = false,
}: {
  lesson?: Lesson
  savedOnly?: boolean
}) {
  const { p } = useStudent()
  const [filter, set] = useState({ ...initial, saved: savedOnly })
  const { query, era, kind, saved } = filter
  const results = useRef<HTMLDivElement>(null)
  const update = (change: Partial<typeof initial>) => set({ ...filter, page: 0, ...change })
  const works = findWorks(lessons, {
    query,
    era,
    kind,
    only: lesson ? [lesson.id] : saved ? p.saved : undefined,
  })
  const total = works.length
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(filter.page, pages - 1)
  const start = page * pageSize
  const turn = (next: number) => {
    update({ page: next })
    results.current?.focus({ preventScroll: true })
    results.current?.scrollIntoView({ block: 'start' })
  }
  const save = () =>
    download(
      readingList(works),
      'epoch-' + (lesson?.id || (saved ? 'bookmarked' : 'reading')) + '-sources.md',
      'text/markdown;charset=utf-8',
    )

  return (
    <div className="shell reference-page">
      <Heading
        eyebrow={lesson ? 'Lesson ' + ordinal(lesson.number) : 'Reference'}
        title={lesson ? lesson.title : 'Source library'}
      >
        {lesson ? (
          <a className="link" href="#/sources">
            <ArrowLeft /> Browse all sources
          </a>
        ) : (
          'Follow a question from a lesson to a document, an object or a dataset. Use the prompts to decide what each source can tell you.'
        )}
      </Heading>
      <Guide />
      {!lesson && (
        <div role="search" aria-label="Source library">
          <div className="ref-tools">
            <label className="find">
              <Search />
              <input
                type="search"
                aria-label="Search sources"
                placeholder="Title, place, topic, keyword…"
                value={query}
                onChange={(e) => update({ query: e.target.value })}
              />
            </label>
            <select
              aria-label="Filter by era"
              value={era}
              onChange={(e) => update({ era: e.target.value })}
            >
              <option value="">All eras</option>
              {eras.map((e, i) => (
                <option key={e.id} value={i}>
                  {ordinal(i + 1)} · {e.title}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by source type"
              value={kind}
              onChange={(e) => update({ kind: e.target.value })}
            >
              <option value="">All source types</option>
              {Object.keys(kinds).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
          <div className="ref-choices">
            <button
              className="ref-choice"
              aria-pressed={saved}
              onClick={() => update({ saved: !saved })}
            >
              <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} /> Bookmarked lessons only
            </button>
            {(query || era || kind || saved) && (
              <button className="link" onClick={() => set(initial)}>
                Clear filters
              </button>
            )}
          </div>
        </div>
      )}
      <div className="ref-results" tabIndex={-1} ref={results}>
        <p role="status">
          {total} {total === 1 ? 'source' : 'sources'}
          {pages > 1 && ' · Showing ' + (start + 1) + '–' + Math.min(start + pageSize, total)}
        </p>
        <button className="link" onClick={save} disabled={!total}>
          <Download /> Download list · Markdown
        </button>
      </div>
      {!total && (
        <div className="empty">
          {saved && !p.saved.length ? (
            <>
              <p>Bookmark a lesson to collect its sources here.</p>
              <a className="link" href="#/lessons">
                Browse lessons <ArrowRight />
              </a>
            </>
          ) : (
            <p>Try a shorter search or clear a filter.</p>
          )}
        </div>
      )}
      <ol className="work-list" aria-label="Matching sources">
        {works.slice(start, start + pageSize).map((work) => (
          <li key={work.url}>
            <div className="ref-top">
              <span className="ref-kind">{work.kind}</span>
              <CopyReference work={work} />
            </div>
            <h2>
              <Outside href={work.url}>{work.name}</Outside>
            </h2>
            {work.uses.map(({ lesson: l, reading }) => (
              <div key={l.id} className="source-use">
                <p>{reading.note}</p>
                <a className="link" href={'#/lesson/' + l.id}>
                  Lesson {ordinal(l.number)} · {l.title} <ArrowRight />
                </a>
              </div>
            ))}
          </li>
        ))}
      </ol>
      {pages > 1 && (
        <nav aria-label="Source pages" className="ref-pager">
          <button className="link" onClick={() => turn(page - 1)} disabled={page === 0}>
            <ArrowLeft /> Previous
          </button>
          <span>
            {page + 1} / {pages}
          </span>
          <button className="link" onClick={() => turn(page + 1)} disabled={page + 1 === pages}>
            Next <ArrowRight />
          </button>
        </nav>
      )}
    </div>
  )
}

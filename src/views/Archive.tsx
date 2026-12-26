import { useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FilePenLine,
  Focus,
  Maximize,
  Minus,
  Plus,
  ScanSearch,
  Printer,
  BookOpen,
} from 'lucide-react'
import { archiveImage, archivePath, exhibits } from '../content/archive.ts'
import type { Exhibit } from '../content/archive.ts'
import { eras, getLesson, ordinal, repo } from '../content/index.ts'
import { Breadcrumbs, CopyLink, Heading, Notes, Outside } from '../common.tsx'
import { useStudent } from '../state.tsx'
import { bounded, place, shift, whole } from './magnifier.ts'
import type { Position } from './magnifier.ts'
import './archive.css'

function Catalogue() {
  const { p } = useStudent()
  return (
    <div className="shell">
      <Heading eyebrow="Visual archive" title="Read the evidence">
        Look closely at an object or photograph from each era. Choose a detail, record what you see and
        compare your interpretation with the collection record.
      </Heading>
      <p className="print-archive">
        <a className="link" href="./atlas.html">
          <Printer size={17} /> Print the picture sheets
        </a>
      </p>
      <div className="artefacts">
        {exhibits.map((item, i) => (
          <a href={archivePath(item)} key={item.lesson}>
            <div className={'object-plate object-' + item.images[0].file}>
              <img src={archiveImage(item.images[0], true)} alt="" loading={i < 4 ? 'eager' : 'lazy'} />
              {item.images.length > 1 && <span>Two views</span>}
            </div>
            <div className="object-label">
              <small>
                Era {ordinal(i + 1)} · {item.date}
              </small>
              <h2>
                {item.title}
                <ArrowUpRight size={19} />
              </h2>
              <p>{item.where}</p>
              {p.notes['object-' + item.lesson] && (
                <span className="inline">
                  <FilePenLine size={15} /> Notes saved
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
      <p className="archive-credits">
        Photographs from The Metropolitan Museum of Art, the Cleveland Museum of Art, the Library of
        Congress and NASA. <Outside href={repo + '/blob/main/docs/archive.md'}>Credits and use</Outside>
      </p>
    </div>
  )
}

function Viewer({ item }: { item: Exhibit }) {
  const [which, choose] = useState(0)
  const [detail, setDetail] = useState<number | null>(null)
  const [pos, set] = useState<Position>(whole)
  const [frame, resize] = useState({ width: 1, height: 1 })
  const windowRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; x: number; y: number; start: Position } | null>(null)
  const photo = item.images[which]
  const [failed, fail] = useState(false)
  const current = detail === null ? null : item.details[detail]
  useLayoutEffect(() => {
    const div = windowRef.current!
    const measure = () =>
      resize({ width: Math.max(1, div.clientWidth), height: Math.max(1, div.clientHeight) })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(div)
    return () => observer.disconnect()
  }, [])
  function show(index: number | null, view = which) {
    if (index === null) {
      set(whole)
    } else {
      const target = item.details[index]
      const [x, y, zoom] = target.focus
      set({ x, y, zoom })
      view = target.image ?? 0
    }
    if (view !== which) fail(false)
    choose(view)
    setDetail(index)
  }
  // Keep the photograph and the selected prompt together on small screens.
  function inspect(i: number) {
    show(detail === i ? null : i)
    const rect = windowRef.current?.getBoundingClientRect()
    if (rect && window.innerWidth <= 900 && rect.top < 0) {
      const correction = Math.max(rect.top - 10, rect.bottom + 305 - window.innerHeight)
      if (correction < 0) window.scrollBy(0, correction)
    }
  }
  function changeZoom(factor: number) {
    const zoom = bounded(pos.zoom * factor, 1, 6)
    if (zoom === 1) show(null)
    else set({ ...pos, zoom })
  }
  function nudge(x: number, y: number) {
    set(shift(photo, frame, pos, x, y))
  }
  const placement = place(photo, frame, pos)
  return (
    <div className="examination">
      <figure className="viewer">
        <div className="lightbox">
          <div
            ref={windowRef}
            className={'view-window' + (pos.zoom > 1 ? ' magnified' : '')}
            role="group"
            tabIndex={0}
            aria-label="Image viewer"
            aria-describedby="viewer-keys"
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey) return
              switch (event.key) {
                case '+':
                case '=':
                  changeZoom(1.5)
                  break
                case '-':
                  changeZoom(1 / 1.5)
                  break
                case '0':
                case 'Home':
                  show(null)
                  break
                case 'ArrowLeft':
                  nudge(52, 0)
                  break
                case 'ArrowRight':
                  nudge(-52, 0)
                  break
                case 'ArrowUp':
                  nudge(0, 52)
                  break
                case 'ArrowDown':
                  nudge(0, -52)
                  break
                default:
                  return
              }
              event.preventDefault()
            }}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0 || pos.zoom <= 1 || failed) return
              event.currentTarget.setPointerCapture(event.pointerId)
              drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: pos }
            }}
            onPointerMove={(event) => {
              const start = drag.current
              if (!start || start.id !== event.pointerId) return
              set(shift(photo, frame, start.start, event.clientX - start.x, event.clientY - start.y))
            }}
            onLostPointerCapture={() => {
              drag.current = null
            }}
            onPointerCancel={() => {
              drag.current = null
            }}
          >
            {failed ? (
              <div className="absent">
                <p>{photo.alt}</p>
                <Outside href={item.catalogue}>View the collection record</Outside>
              </div>
            ) : (
              <img
                key={photo.file}
                src={archiveImage(photo)}
                style={placement}
                alt={photo.alt}
                draggable={false}
                onError={() => fail(true)}
              />
            )}
          </div>
          <div className="magnification" aria-label="Magnification" role="group">
            <button onClick={() => changeZoom(1 / 1.5)} disabled={pos.zoom <= 1} aria-label="Zoom out">
              <Minus />
            </button>
            <output aria-label="Zoom level">{Math.round(pos.zoom * 100)}%</output>
            <button onClick={() => changeZoom(1.5)} disabled={pos.zoom >= 6} aria-label="Zoom in">
              <Plus />
            </button>
            <button onClick={() => show(null)} aria-label="Fit whole image">
              <Maximize />
              Fit
            </button>
            {item.images.length === 1 && <small>Drag to move</small>}
            {item.images.length > 1 && (
              <div className="exposures">
                {item.images.map((img, index) => (
                  <button
                    key={img.file}
                    aria-pressed={index === which}
                    onClick={() => show(null, index)}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <figcaption>
          <Outside href={item.catalogue}>{item.source}</Outside>
          <small id="viewer-keys">
            Drag a zoomed image to move it. With a keyboard, focus the image and use +, −, arrows or 0 to
            fit.
          </small>
        </figcaption>
      </figure>
      <section className="observations" aria-label="Guided details">
        <div className="eyebrow">
          <Focus size={17} /> Look closer
        </div>
        <h2>Choose a detail</h2>
        <p>Inspect the photograph before opening the interpretation.</p>
        <div className="detail-list">
          {item.details.map((d, i) => (
            <button key={i} aria-pressed={detail === i} onClick={() => inspect(i)}>
              <span>{ordinal(i + 1)}</span>
              {d.name}
              <ScanSearch size={19} />
            </button>
          ))}
        </div>
        <div aria-live="polite" className="inspection">
          {current ? (
            <article key={detail}>
              <h3>{current.question}</h3>
              <details>
                <summary>
                  Compare an interpretation
                  <ChevronDown size={17} />
                </summary>
                <p>{current.reading}</p>
              </details>
            </article>
          ) : (
            <article>
              <h3>What can the image tell you?</h3>
              <p>
                Start with a shape, a material or a gesture you can point to. What would you need to look
                up?
              </p>
            </article>
          )}
        </div>
      </section>
    </div>
  )
}
export default function Archive({ item }: { item?: Exhibit }) {
  if (!item) return <Catalogue />
  const lesson = getLesson(item.lesson)!
  const i = lesson.era,
    previous = exhibits[i - 1],
    next = exhibits[i + 1]
  return (
    <div className="shell archive">
      <Breadcrumbs
        items={[
          ['Visual archive', 'archive'],
          [eras[i].title, ''],
        ]}
      />
      <div className="between object-heading">
        <div>
          <h1>{item.title}</h1>
          <div className="metadata">
            <span>{item.where}</span>
            <span>{item.date}</span>
            <span>{item.medium}</span>
          </div>
        </div>
        <CopyLink />
      </div>
      <Viewer item={item} />
      <div className="archive-inquiry">
        <section>
          <h2>Collection context</h2>
          <p>{item.scope}</p>
          <a className="link" href={'#/lesson/' + item.lesson}>
            <BookOpen size={18} />
            {lesson.title}
            <ArrowRight size={16} />
          </a>
          <a className="link" href={'./atlas.html#' + item.lesson}>
            <Printer size={17} />
            Printable activity sheet
          </a>
          <Outside className="link" href={repo + '/blob/main/docs/archive.md'}>
            Image credits and rights
          </Outside>
        </section>
        <section>
          <h2>Write a source note</h2>
          <p>{item.task}</p>
          <Notes
            id={'object-' + item.lesson}
            label="Your observations"
            hint="I see… I infer… To test this, I would look for…"
          />
        </section>
      </div>
      <div className="split-links">
        <a href={previous ? archivePath(previous) : '#/archive'}>
          <ArrowLeft size={17} /> {previous ? previous.title : 'Visual archive'}
        </a>
        <a href={next ? archivePath(next) : '#/archive'}>
          {next ? next.title : 'All objects'} <ArrowRight size={17} />
        </a>
      </div>
    </div>
  )
}

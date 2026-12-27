import { shareURL } from './edition.ts'
import { studyPath } from './content/tracks.ts'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  X,
  Link as LinkIcon,
} from 'lucide-react'
import { eras, ordinal, transcripts } from './content/index.ts'
import type { Lesson } from './content/types.ts'
import { seminars, readingText, exerciseText } from './content/seminars.ts'
import type { Seminar } from './content/seminars.ts'
import { toggle } from './progress.ts'
import { useStudent } from './state.tsx'

const Locator = lazy(() => import('./views/Locator.tsx'))
export function LocationMap({ lesson }: { lesson: Lesson }) {
  return (
    <Suspense fallback={<svg className="locator" aria-hidden="true" />}>
      <Locator lesson={lesson} />
    </Suspense>
  )
}
export function Brand() {
  return (
    <a href="#/" className="brand" aria-label="Epoch home">
      <img src="./mark.svg" alt="" width="36" height="36" />
      Epoch
    </a>
  )
}
export function Outside({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children} <ExternalLink aria-hidden size={15} />
    </a>
  )
}
export function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumbs">
      <a href="#/">Explore</a>
      {items.map(([name, path], i) => (
        <span key={i}>
          <ChevronRight size={14} />
          {path ? <a href={'#/' + path}>{name}</a> : <span aria-current="page">{name}</span>}
        </span>
      ))}
    </nav>
  )
}
export function Heading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="page-head">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {children && <div className="lede">{children}</div>}
    </div>
  )
}
export function Modal({
  title,
  children,
  close,
  large = false,
}: {
  title: string
  children: ReactNode
  close: () => void
  large?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = old
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      className={large ? 'large' : ''}
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal-inner">
        <div className="between">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={close} aria-label="Close dialog">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Save({ lesson, words = false }: { lesson: Lesson; words?: boolean }) {
  const { p, update, notice } = useStudent()
  const active = p.saved.includes(lesson.id)
  const label = active ? 'Remove bookmark' : 'Bookmark'
  return (
    <button
      className={(words ? 'btn soft' : 'icon-btn') + (active ? ' chosen' : '')}
      aria-pressed={active}
      aria-label={label + ' · ' + lesson.title}
      title={label}
      onClick={() => {
        update((s) => ({ ...s, saved: toggle(s.saved, lesson.id) }))
        notice(active ? 'Bookmark removed' : 'Saved to My learning')
      }}
    >
      <Bookmark size={19} fill={active ? 'currentColor' : 'none'} />
      {words && (active ? 'Saved' : 'Bookmark')}
    </button>
  )
}
export function CopyLink() {
  const [manual, setManual] = useState(false)
  const { notice } = useStudent()
  return (
    <>
      <button
        className="icon-btn"
        title="Copy link"
        aria-label="Copy link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(shareURL())
            notice('Link copied')
          } catch {
            setManual(true)
          }
        }}
      >
        <LinkIcon size={19} />
      </button>
      {manual && (
        <input aria-label="Page link" readOnly onFocus={(e) => e.target.select()} value={shareURL()} />
      )}
    </>
  )
}
export function Meter({ value, total = 8 }: { value: number; total?: number }) {
  return <progress max={total} value={value} aria-label={value + ' of ' + total + ' lessons complete'} />
}
export function LessonRow({
  lesson: l,
  withArt = false,
  track,
}: {
  lesson: Lesson
  withArt?: boolean
  track?: string
}) {
  const to = '#/' + studyPath(l.id, track)
  const { p } = useStudent()
  const done = p.done.includes(l.id)
  return (
    <div className="lesson-row">
      <a href={to}>
        {withArt ? (
          <LocationMap lesson={l} />
        ) : (
          <span className={'row-index ' + (done ? 'complete' : '')}>
            {done ? <Check aria-label="Completed" size={18} /> : ordinal(l.index + 1)}
          </span>
        )}
        <div className="row-title">
          <strong>{l.title}</strong>
          <small>
            {withArt && done ? 'Completed · ' : ''}
            {l.date} · {l.place}
          </small>
        </div>
        <div className="row-meta">
          <span className={'level ' + l.level}>{l.level}</span>
          <span className="time">
            <Clock3 size={14} />
            {l.minutes} min
          </span>
        </div>
      </a>
      <Save lesson={l} />
      <a className="row-arrow" href={to} aria-label={'Open ' + l.title} tabIndex={-1}>
        <ChevronRight size={18} />
      </a>
    </div>
  )
}
export function Notes({
  id,
  label = 'Your notes',
  hint = 'Record your reasoning, evidence and any question you want to revisit.',
}: {
  id: string
  label?: string
  hint?: string
}) {
  const { p, update, writable } = useStudent()
  return (
    <div className="notes">
      <label htmlFor={'note-' + id}>{label}</label>
      <textarea
        id={'note-' + id}
        rows={5}
        maxLength={4000}
        placeholder={hint}
        value={p.notes[id] ?? ''}
        onChange={(e) => {
          const value = e.target.value
          update((s) => {
            const notes = { ...s.notes }
            if (value) notes[id] = value
            else delete notes[id]
            return { ...s, notes }
          })
        }}
      />
      <small>
        {writable ? 'Saved on this device' : 'Temporary session'} ·{' '}
        {(p.notes[id] ?? '').length.toLocaleString()} / 4,000
      </small>
    </div>
  )
}
export function AudioIntro({ id, preview = false }: { id: string; preview?: boolean }) {
  return (
    <div className="audio-box">
      <span className="inline">
        <Headphones size={19} /> Listen to the introduction
      </span>
      <audio
        controls
        preload={preview ? 'none' : 'metadata'}
        aria-label={eras.find((e) => e.id === id)?.title + ' introduction'}
        src={'./media/' + id + '.mp3'}
      />
      <details>
        <summary>Transcript</summary>
        <p>{transcripts[id]}</p>
      </details>
    </div>
  )
}
export function ReadAloud(props: { lesson: Lesson } | { seminar: Seminar }) {
  const [state, set] = useState<'idle' | 'playing' | 'paused' | 'error'>('idle')
  const live = useRef(false)
  useEffect(
    () => () => {
      if (live.current) {
        live.current = false
        speechSynthesis.cancel()
      }
    },
    [],
  )
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return null
  function start() {
    if (state === 'playing') {
      speechSynthesis.pause()
      set('paused')
      return
    }
    if (state === 'paused') {
      speechSynthesis.resume()
      set('playing')
      return
    }
    const seminar = 'lesson' in props ? seminars['field-' + props.lesson.id] : props.seminar
    const parts = (
      'lesson' in props
        ? [
            props.lesson.title,
            props.lesson.lead,
            ...props.lesson.story.flatMap((paragraph, i) => [props.lesson.headings[i + 1], paragraph]),
            ...readingText(seminar),
            props.lesson.lens,
            props.lesson.prompt,
            props.lesson.workshop.title,
            props.lesson.workshop.setup,
            props.lesson.workshop.task,
            ...exerciseText(seminar.exercise),
          ]
        : readingText(seminar)
    ).flatMap((text) => (text ? text.split(/(?<=[.!?])\s+/) : []))
    live.current = true
    set('playing')
    function play() {
      if (!live.current) return
      const part = parts.shift()
      if (!part) {
        live.current = false
        set('idle')
        return
      }
      const voice = new SpeechSynthesisUtterance(part)
      voice.lang = 'en-US'
      voice.rate = 0.97
      voice.onend = play
      voice.onerror = () => {
        if (live.current) {
          live.current = false
          set('error')
        }
      }
      speechSynthesis.speak(voice)
    }
    play()
  }
  return (
    <>
      <button className="btn soft" onClick={start}>
        {state === 'playing' ? <Pause /> : state === 'paused' ? <Play /> : <Volume2 />}
        {state === 'playing'
          ? 'Pause'
          : state === 'paused'
            ? 'Resume'
            : 'seminar' in props
              ? 'Listen to the reading'
              : 'Listen'}
      </button>
      {(state === 'playing' || state === 'paused') && (
        <button
          className="icon-btn"
          title="Stop reading"
          aria-label="Stop reading"
          onClick={() => {
            live.current = false
            speechSynthesis.cancel()
            set('idle')
          }}
        >
          <RotateCcw size={18} />
        </button>
      )}
      {state === 'error' && (
        <small role="status">No reading voice is available. Try the recorded era introduction.</small>
      )}
    </>
  )
}
export function Next({ path, children }: { path: string; children: ReactNode }) {
  return (
    <a className="btn primary" href={'#/' + path}>
      {children}
      <ArrowRight />
    </a>
  )
}
export const eraPath = (index: number) => '#/era/' + eras[index].id

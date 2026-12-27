import { useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react'
import { art, eras, getLesson, inEra, lessons, ordinal } from '../content/index.ts'
import { exhibitFor, archivePath } from '../content/archive.ts'
import { weekFromKey, weekHref, phases, nextWeek, weeks } from '../content/schedule.ts'
import { studyPath, trackFor } from '../content/tracks.ts'
import { due, fresh, nextStudy, parseProgress } from '../progress.ts'
import type { Progress } from '../progress.ts'
import { courseHome, download } from '../edition.ts'
import { useStudent } from '../state.tsx'
import { Heading, LessonRow, Meter, Modal, Next, eraPath } from '../common.tsx'

function noteInfo(key: string) {
  const study = getLesson(key)
  if (study) return { title: study.title, path: '#/lesson/' + key }
  if (key.startsWith('object-')) {
    const item = exhibitFor(key.slice(7))!
    return { title: 'Visual archive · ' + item.title, path: archivePath(item) }
  }
  const w = weekFromKey(key)
  if (w)
    return { title: 'Week ' + w.number + ' · ' + phases[w.phase] + ' · ' + w.title, path: weekHref(w) }
  const [kind, id] = key.split('-')
  const era = eras.find((e) => e.id === id)!
  return { title: kind === 'lab' ? era.lab : era.project, path: '#/' + kind + '/' + id }
}
function Backup() {
  const { p, replace, notice, writable, original } = useStudent()
  const [action, setAction] = useState<Progress | 'reset' | null>(null)
  const [error, setError] = useState('')
  const stamp = new Date().toISOString().slice(0, 10)
  function save() {
    download(JSON.stringify(p, null, 2), 'epoch-' + stamp + '.json', 'application/json')
  }
  function notes() {
    const body = Object.entries(p.notes)
      .map(([k, t]) => noteInfo(k).title + '\n' + t)
      .join('\n\n')
    download(
      'Epoch study notebook · ' + stamp + '\n\n' + body,
      'epoch-notes-' + stamp + '.txt',
      'text/plain',
    )
  }
  async function load(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError('')
    try {
      if (file.size > 6000000) throw Error()
      setAction(parseProgress(await file.text()))
    } catch {
      setError('This file is not a valid Epoch backup. Your records have not changed.')
    }
  }
  return (
    <section className="backup">
      <h2>Your data</h2>
      <p>
        {writable
          ? 'Progress, bookmarks and notes stay in this browser. Clearing site data removes them.'
          : 'This session could not be saved in the browser.'}{' '}
        Download a private backup before changing devices. Notes are included as plain text.
      </p>
      {courseHome && (
        <p>
          This offline copy keeps a separate notebook. Some browsers limit storage for local files.
          Export after each session and import your backup to continue on the web or in a new folder.
        </p>
      )}
      {original !== undefined && (
        <div className="backup-recovery">
          <p>
            The original record could not be read. Save a private copy before restoring a backup or
            clearing data. Export backup saves your work from this temporary session separately.
          </p>
          <button
            className="btn soft"
            onClick={() => download(original, 'epoch-original-' + stamp + '.txt', 'text/plain')}
          >
            <Download /> Download original data
          </button>
        </div>
      )}
      <div className="actions">
        <button className="btn soft" onClick={save}>
          <Download />
          Export backup
        </button>
        <label className="btn soft file">
          <Upload />
          Import backup
          <input
            type="file"
            accept=".json,application/json"
            aria-label="Import backup"
            onChange={load}
          />
        </label>
        <button className="btn soft" onClick={notes} disabled={Object.keys(p.notes).length === 0}>
          <FileText />
          Download notes
        </button>
        <button className="link danger" onClick={() => setAction('reset')}>
          <Trash2 size={17} />
          Clear data
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {action && (
        <Modal
          title={action === 'reset' ? 'Clear your study history?' : 'Restore this backup?'}
          close={() => setAction(null)}
        >
          <p>
            {action === 'reset'
              ? 'Remove all your progress, responses, reviews and bookmarks from this browser. This cannot be undone.'
              : 'This replaces your current records with ' +
                action.done.length +
                ' completed lessons, ' +
                action.saved.length +
                ' bookmarks, ' +
                action.weeks.length +
                ' study weeks, ' +
                Object.keys(action.choices).length +
                ' evidence responses, ' +
                action.labs.length +
                ' labs and ' +
                Object.keys(action.notes).length +
                ' notes.'}
          </p>
          {original !== undefined && (
            <p>
              This will overwrite the unreadable record too. Cancel to download the original data first.
            </p>
          )}
          <button className="link" onClick={save}>
            Back up current records first
          </button>
          <div className="actions">
            <button className="btn soft" onClick={() => setAction(null)}>
              Cancel
            </button>
            <button
              className="btn primary"
              onClick={() => {
                const saved = replace(action === 'reset' ? fresh() : action)
                const result = action === 'reset' ? 'Data cleared' : 'Backup restored'
                notice(saved ? result : result + ' for this session only')
                setAction(null)
              }}
            >
              {action === 'reset' ? 'Clear all data' : 'Replace my records'}
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}

export function Library({ section }: { section: string }) {
  const { p } = useStudent()
  const n = nextStudy(p)
  const count = due(p).length
  const week = nextWeek(p.weeks, p.lastWeek)
  const tab = ['saved', 'notes', 'done'].includes(section) ? section : 'progress'
  const rows = lessons.filter((l) => (tab === 'saved' ? p.saved : p.done).includes(l.id))
  const notes = Object.entries(p.notes)
  return (
    <div className="shell learning">
      <Heading eyebrow="Your study space" title="My learning">
        Return to a lesson, revisit a question or pick up a project. No account needed.
      </Heading>
      <div className="stats">
        <div>
          <BookOpen />
          <strong>
            {p.done.length} / {lessons.length}
          </strong>
          Lessons complete
          <Meter value={p.done.length} total={lessons.length} />
        </div>
        <a href="#/review">
          <RotateCcw />
          <strong>{count}</strong>Due for review <ArrowRight size={17} />
        </a>
        <a href="#/library/saved">
          <Bookmark />
          <strong>{p.saved.length}</strong>Bookmarks <ArrowRight size={17} />
        </a>
        <a href="#/plan">
          <CheckCircle2 />
          <strong>
            {eras.filter((e) => e.tasks.every((_, i) => p.tasks.includes(e.id + '-' + i))).length} / 8
          </strong>
          Projects finished <ArrowRight size={17} />
        </a>
      </div>
      <div className="return-strip">
        {n ? (
          <>
            <span>
              {trackFor(n.id, p.track)?.name ?? (p.last ? 'Continue learning' : 'First lesson')}
            </span>
            <a href={'#/' + studyPath(n.id, p.track)}>
              {n.title}
              <ArrowRight size={17} />
            </a>
          </>
        ) : (
          <span>All lessons complete</span>
        )}
        <a href="#/review">
          Review queue <ArrowRight size={16} />
        </a>
      </div>
      <div className="activity-links">
        <a href={week ? weekHref(week) : '#/plan'}>
          <span>
            {week
              ? 'Study week ' + week.number + ' · ' + phases[week.phase]
              : 'All study weeks finished'}
          </span>
          <strong>
            {p.weeks.length} / {weeks.length} weeks <ArrowRight size={16} />
          </strong>
        </a>
        <a href="#/plan">
          <span>Evidence exercises</span>
          <strong>
            {Object.keys(p.choices).length} / {weeks.length} attempted <ArrowRight size={16} />
          </strong>
        </a>
        <a href="#/labs">
          <span>Interactive labs</span>
          <strong>
            {p.labs.length} / {eras.length} finished <ArrowRight size={16} />
          </strong>
        </a>
      </div>
      <nav aria-label="Your records" className="tabs">
        {[
          ['progress', 'Eras'],
          ['saved', 'Bookmarks'],
          ['notes', 'Notes'],
          ['done', 'Completed'],
        ].map(([id, title]) => (
          <a key={id} href={'#/library/' + id} aria-current={tab === id ? 'page' : undefined}>
            {title}
          </a>
        ))}
      </nav>
      {tab === 'progress' ? (
        <div className="overview">
          {eras.map((e, i) => {
            const done = inEra(i).filter((l) => p.done.includes(l.id)).length
            return (
              <a href={eraPath(i)} key={e.id}>
                <img src={art(i)} alt="" />
                <div>
                  <div className="between">
                    <strong>
                      {ordinal(i + 1)} · {e.title}
                    </strong>
                    <span>{done}/8</span>
                  </div>
                  <Meter value={done} />
                </div>
              </a>
            )
          })}
        </div>
      ) : tab === 'notes' ? (
        notes.length ? (
          notes.map(([k, text]) => (
            <a className="notecard" href={noteInfo(k).path} key={k}>
              <h3>
                {noteInfo(k).title} <ArrowRight size={19} />
              </h3>
              <p>{text}</p>
            </a>
          ))
        ) : (
          <p>
            Write a response in a lesson, visual study, study week, lab or project to begin your
            notebook.
          </p>
        )
      ) : rows.length ? (
        rows.map((l) => <LessonRow key={l.id} lesson={l} withArt />)
      ) : (
        <div className="empty">
          <p>
            {tab === 'saved'
              ? 'Select the bookmark beside a lesson to keep it here.'
              : 'Choose “Mark complete” after studying a lesson to see it here.'}
          </p>
          <Next path="lessons">Browse lessons</Next>
        </div>
      )}
      {tab === 'saved' && p.saved.length > 0 && (
        <a className="link source-more" href="#/sources/saved">
          Reading list for bookmarks <ArrowRight />
        </a>
      )}
      <Backup />
    </div>
  )
}

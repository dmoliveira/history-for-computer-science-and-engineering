import { useState } from 'react'
import { ArrowUp, Copy, LibraryBig } from 'lucide-react'
import type { Lesson, Reading } from '../content/types.ts'
import { reference } from '../content/references.ts'
import { Outside } from '../common.tsx'
import { useStudent } from '../state.tsx'
import './readings.css'

export function CopyReference({ work }: { work: Pick<Reading, 'name' | 'url'> }) {
  const { notice } = useStudent()
  const [manual, setManual] = useState(false)
  async function copy() {
    if (manual) return setManual(false)
    try {
      await navigator.clipboard.writeText(reference(work))
      notice('Reference copied')
    } catch {
      setManual(true)
    }
  }
  return (
    <>
      <button
        type="button"
        className="ref-action"
        onClick={copy}
        aria-label={(manual ? 'Hide reference for ' : 'Copy reference for ') + work.name}
      >
        <Copy size={14} />
        {manual ? 'Hide reference' : 'Copy reference'}
      </button>
      {manual && (
        <textarea
          className="ref-text"
          readOnly
          autoFocus
          rows={4}
          aria-label="Select and copy this reference"
          value={reference(work)}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </>
  )
}

// Page routing uses the URL fragment. Keep a student's route while moving between
// the passage and its citation, including in the file:// edition.
export function focusAt(id: string) {
  const node = document.getElementById(id)
  node?.focus({ preventScroll: true })
  node?.scrollIntoView({ block: 'center' })
}
export function Citations({ lesson, paragraph }: { lesson: Lesson; paragraph: number }) {
  return lesson.sources.map(
    (r, i) =>
      r.supports?.includes(paragraph) && (
        <button
          key={r.url}
          id={'cite-' + i + '-' + paragraph}
          className="cite-link"
          type="button"
          aria-label={'Read source ' + (i + 1) + ' · ' + r.name}
          aria-controls={'ref-' + i}
          title={r.name}
          onClick={() => focusAt('ref-' + i)}
        >
          [{i + 1}]
        </button>
      ),
  )
}

export function Readings({ lesson, returnLinks = false }: { lesson: Lesson; returnLinks?: boolean }) {
  return (
    <ol className="reading-list">
      {lesson.sources.map((r, i) => (
        <li key={r.url} id={'ref-' + i} tabIndex={-1}>
          <span className="ref-number" aria-hidden="true">
            {i + 1}
          </span>
          <div className="ref-body">
            <span className="ref-kind">{r.kind}</span>
            <Outside href={r.url}>{r.name}</Outside>
            <p className="ref-note">{r.note}</p>
            <div className="ref-actions">
              <CopyReference work={r} />
              {returnLinks &&
                r.supports?.map((paragraph, _, points) => (
                  <button
                    key={paragraph}
                    className="ref-action"
                    type="button"
                    onClick={() => focusAt('cite-' + i + '-' + paragraph)}
                    aria-label={
                      (points.length === 1 ? 'Back to passage · paragraph ' : 'Back to paragraph ') +
                      paragraph +
                      ', source ' +
                      (i + 1)
                    }
                  >
                    <ArrowUp size={14} />
                    {points.length === 1 ? 'Back to passage' : 'Paragraph ' + paragraph}
                  </button>
                ))}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function SourceLink({ lesson }: { lesson: Lesson }) {
  return (
    <a className="link source-more" href={'#/sources/' + lesson.id}>
      <LibraryBig size={17} /> Reading list for this lesson
    </a>
  )
}

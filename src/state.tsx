import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { storageKey } from './progress.ts'
import type { Progress } from './progress.ts'
import { openNotebook } from './notebook.ts'
import type { Edit, Snapshot } from './notebook.ts'

type Student = Snapshot & {
  update: (change: Edit) => void
  replace: (record: Progress) => boolean
  notice: (message: string) => void
}
const Context = createContext<Student | null>(null)
export const useStudent = () => useContext(Context)!
export function StudentProvider({ children }: { children: ReactNode }) {
  const [notebook] = useState(() => openNotebook(() => window.localStorage))
  const [view, show] = useState(notebook.read)
  const update = useCallback((change: Edit) => show(notebook.edit(change)), [notebook])
  const replace = useCallback(
    (record: Progress) => {
      const saved = notebook.replace(record)
      show(saved)
      return saved.writable
    },
    [notebook],
  )
  const [message, setMessage] = useState({ text: '', id: 0 })
  const notice = useCallback((text: string) => setMessage((last) => ({ text, id: last.id + 1 })), [])
  useEffect(() => {
    function refresh() {
      show(notebook.read())
    }
    function changed(e: StorageEvent) {
      if (e.key === storageKey || e.key === null) refresh()
    }
    window.addEventListener('storage', changed)
    window.addEventListener('pageshow', refresh)
    refresh()
    return () => {
      window.removeEventListener('storage', changed)
      window.removeEventListener('pageshow', refresh)
    }
  }, [notebook])
  useEffect(() => {
    if (!message.text) return
    const t = window.setTimeout(() => setMessage((m) => ({ ...m, text: '' })), 2800)
    return () => clearTimeout(t)
  }, [message])
  return (
    <Context.Provider value={{ ...view, update, replace, notice }}>
      {!view.writable && (
        <div className="warning" role="alert">
          {view.original !== undefined
            ? 'The saved notebook is unreadable. The original data is still available.'
            : 'This browser could not save your study record.'}{' '}
          This session is temporary. <a href="#/library">Export a backup</a> before leaving.
        </div>
      )}
      {children}
      <div role="status" className={'toast ' + (message.text ? 'show' : '')}>
        {message.text}
      </div>
    </Context.Provider>
  )
}

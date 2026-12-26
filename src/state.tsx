import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { Dispatch, SetStateAction, ReactNode } from 'react'
import { fresh, parseProgress, storageKey } from './progress.ts'
import type { Progress } from './progress.ts'

function read() {
  try {
    const data = localStorage.getItem(storageKey)
    return { initial: data ? parseProgress(data) : fresh(), writable: true }
  } catch {
    return { initial: fresh(), writable: false }
  }
}
type Student = {
  p: Progress
  update: Dispatch<SetStateAction<Progress>>
  writable: boolean
  notice: (message: string) => void
}
const Context = createContext<Student | null>(null)
export const useStudent = () => useContext(Context)!
export function StudentProvider({ children }: { children: ReactNode }) {
  const [{ initial, writable: canSave }] = useState(read)
  const [writable, setWritable] = useState(canSave)
  const [p, update] = useState(initial)
  const [message, setMessage] = useState({ text: '', id: 0 })
  const notice = useCallback((text: string) => setMessage((last) => ({ text, id: last.id + 1 })), [])
  useEffect(() => {
    if (!writable) return
    try {
      const raw = JSON.stringify(p)
      if (localStorage.getItem(storageKey) !== raw) localStorage.setItem(storageKey, raw)
    } catch {
      setWritable(false)
    }
  }, [p, writable])
  useEffect(() => {
    function merge(e: StorageEvent) {
      if (e.key !== storageKey) return
      try {
        update(e.newValue ? parseProgress(e.newValue) : fresh())
      } catch {
        setWritable(false)
      }
    }
    window.addEventListener('storage', merge)
    return () => window.removeEventListener('storage', merge)
  }, [])
  useEffect(() => {
    if (!message.text) return
    const t = window.setTimeout(() => setMessage((m) => ({ ...m, text: '' })), 2800)
    return () => clearTimeout(t)
  }, [message])
  return (
    <Context.Provider value={{ p, update, writable, notice }}>
      {!writable && (
        <div className="warning" role="alert">
          Local storage is unavailable or contains unreadable data. This session is temporary.{' '}
          <a href="#/library">Export a backup</a> before leaving.
        </div>
      )}
      {children}
      <div role="status" className={'toast ' + (message.text ? 'show' : '')}>
        {message.text}
      </div>
    </Context.Provider>
  )
}

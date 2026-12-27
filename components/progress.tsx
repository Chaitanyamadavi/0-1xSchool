'use client'
import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react'
import { empty, parseProgress, summary, type Progress } from '@/lib/progress'
import type { Catalog } from '@/lib/types'

const key = '0-1xSchool:progress'
const event = 'school-progress'
function subscribe(update: () => void) {
  window.addEventListener('storage', update)
  window.addEventListener(event, update)
  return () => {
    window.removeEventListener('storage', update)
    window.removeEventListener(event, update)
  }
}
function read() {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function decode(raw: string | null, catalog: Catalog) {
  try {
    return raw ? parseProgress(raw, catalog) : empty
  } catch {
    return empty
  }
}
type Field = 'completed' | 'solved' | 'bookmarks'
type Store = Catalog &
  ReturnType<typeof summary> & {
    data: Progress
    ready: boolean
    toggle: (field: Field, slug: string) => void
    visit: (slug: string) => void
    replace: (data: Progress) => void
  }
const Context = createContext<Store | null>(null)
export function useSchool() {
  const value = useContext(Context)
  if (!value) throw new Error('Missing school provider')
  return value
}
export function School({ catalog, children }: { catalog: Catalog; children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, read, () => undefined)
  const [memory, setMemory] = useState<Progress | null>(null)
  const data = useMemo(() => memory ?? decode(raw ?? null, catalog), [raw, memory, catalog])
  const replace = useCallback((next: Progress) => {
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setMemory(null)
      window.dispatchEvent(new Event(event))
    } catch {
      setMemory(next)
    }
  }, [])
  const visit = useCallback(
    (slug: string) => {
      const latest = memory ?? decode(read(), catalog)
      if (latest.last !== slug) replace({ ...latest, last: slug })
    },
    [memory, catalog, replace],
  )
  function toggle(field: Field, slug: string) {
    const items = data[field]
    replace({
      ...data,
      [field]: items.includes(slug) ? items.filter((id) => slug !== id) : [...items, slug],
    })
  }
  return (
    <Context.Provider
      value={{
        ready: raw !== undefined,
        ...catalog,
        ...summary(data, catalog),
        data,
        toggle,
        visit,
        replace,
      }}
    >
      {memory && (
        <div
          role="alert"
          className="fixed bottom-3 right-3 z-50 max-w-xs rounded-lg bg-amber-100 p-4 text-sm text-black"
        >
          Storage unavailable. Export progress before leaving this page.
        </div>
      )}
      {children}
    </Context.Provider>
  )
}
export function Meter({ value }: { value: number }) {
  return (
    <div
      className="meter"
      role="progressbar"
      aria-label="Completion"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ width: value + '%' }} />
    </div>
  )
}

'use client'
import { useRef, useState } from 'react'
import Link from 'next/link'
import { Download, Upload, ChevronRight } from 'lucide-react'
import { parseProgress, type Progress } from '@/lib/progress'
import { Meter, useSchool } from './progress'
import { Button } from './ui/button'

export function ProgressPage() {
  const school = useSchool()
  const { lectures, problems, data, replace, percent, done, total } = school
  const file = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<Progress | null>(null)
  const [message, setMessage] = useState('')
  function download() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
    )
    link.download = '0-1xSchool-progress.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  async function load(input: HTMLInputElement) {
    const selected = input.files?.[0]
    input.value = ''
    if (!selected) return
    setMessage('')
    setPending(null)
    try {
      if (selected.size > 1000000) throw new Error('Too large')
      setPending(parseProgress(await selected.text(), school))
    } catch {
      setMessage('Could not read this file. Select a 0-1xSchool progress JSON export under 1 MB.')
    }
  }
  return (
    <>
      <section className="panel mb-8 p-5">
        <h2 className="flex justify-between">
          Overall progress <span className="accent">{percent}%</span>
        </h2>
        <Meter value={percent} />
        <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/lectures" className="text-link">
            {data.completed.length} / {lectures.length} lectures
          </Link>
          <Link href="/problems" className="text-link">
            {data.solved.length} / {problems.length} problems
          </Link>
          <Link href="/bookmarks" className="text-link">
            {data.bookmarks.length} bookmarks
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="sm" onClick={download}>
            <Download />
            Export progress
          </Button>
          <Button size="sm" variant="outline" onClick={() => file.current?.click()}>
            <Upload />
            Import progress
          </Button>
          <input
            ref={file}
            type="file"
            hidden
            accept=".json,application/json"
            onChange={(e) => load(e.target)}
          />
        </div>
        <div aria-live="polite">
          {message && <p className="mt-4 text-sm">{message}</p>}
          {pending && (
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-4 text-sm">
                Replace your {done} of {total} completed items with {pending.completed.length}{' '}
                lectures, {pending.solved.length} solved problems and {pending.bookmarks.length}{' '}
                bookmarks? This also replaces your last lecture.
              </p>
              <Button
                size="sm"
                onClick={() => {
                  replace(pending)
                  setPending(null)
                  setMessage('Progress imported.')
                }}
              >
                Replace progress
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setPending(null)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </section>
      <h2 className="mb-4">Module progress</h2>
      <div className="panel rows">
        {[...new Set(lectures.map((l) => l.topic))].map((topic) => {
          const items = lectures.filter((l) => l.topic === topic)
          const count = items.filter((l) => data.completed.includes(l.slug)).length
          const next = items.find((l) => !data.completed.includes(l.slug)) ?? items[0]
          return (
            <Link key={topic} href={'/lectures/' + next.slug} className="row">
              {topic}
              <span
                className={
                  'ml-auto shrink-0 text-sm ' + (count === items.length ? 'success' : 'text-muted')
                }
              >
                {count} / {items.length}
              </span>
              <ChevronRight size={16} />
            </Link>
          )
        })}
      </div>
    </>
  )
}

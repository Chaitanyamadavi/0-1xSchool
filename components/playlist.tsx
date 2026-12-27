'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, CircleCheck, ListVideo, Play, CirclePlay } from 'lucide-react'
import { Mark, Video } from './actions'
import { Meter, useSchool } from './progress'
import { Button, buttonVariants } from './ui/button'
import type { Lecture } from '@/lib/types'

export function Playlist({ current }: { current?: string }) {
  const { lectures, data } = useSchool()
  const count = data.completed.length
  return (
    <nav className="panel playlist" aria-label="Lecture playlist">
      <div className="px-5 pt-5">
        <h2 className="flex items-center gap-2 text-lg">
          <ListVideo size={21} className="accent" /> Course playlist
        </h2>
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          {count} of {lectures.length} completed
        </p>
        <Meter value={(100 * count) / lectures.length} />
      </div>
      <ol>
        {lectures.map((l) => {
          const active = current === l.slug
          return (
            <li key={l.slug}>
              <Link
                href={'/lectures/' + l.slug}
                aria-current={active ? 'page' : undefined}
                className="row"
              >
                {active ? <Play size={17} fill="currentColor" /> : <CirclePlay size={18} />}
                {l.title}
                {data.completed.includes(l.slug) && (
                  <CircleCheck className="success ml-auto" aria-label="Completed" size={18} />
                )}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function Step({ previous = false, item }: { previous?: boolean; item?: Lecture }) {
  const content = previous ? (
    <>
      <ArrowLeft />
      Previous
    </>
  ) : (
    <>
      Next
      <ArrowRight />
    </>
  )
  return item ? (
    <Link
      href={'/lectures/' + item.slug}
      rel={previous ? 'prev' : 'next'}
      className={buttonVariants({ variant: 'outline' })}
    >
      {content}
    </Link>
  ) : (
    <Button variant="outline" disabled>
      {content}
    </Button>
  )
}

export function LecturePlayer({ slug }: { slug?: string }) {
  const { lectures, data, ready } = useSchool()
  // Wait for browser storage on the playlist landing page before mounting Drive.
  if (!slug && !ready)
    return (
      <div className="empty" role="status">
        Loading playlist…
      </div>
    )
  const index = Math.max(
    0,
    lectures.findIndex((l) => l.slug === (slug ?? data.last)),
  )
  const current = lectures[index]
  if (!current) return <p className="empty">No lectures available yet.</p>
  return (
    <div className="course">
      <article className="min-w-0">
        <h1 className="mb-5">{current.title}</h1>
        <Video key={current.slug} url={current.drive} title={current.title} />
        <div className="course-controls">
          <nav aria-label="Lecture navigation" className="flex gap-2">
            <Step previous item={lectures[index - 1]} />
            <Step item={lectures[index + 1]} />
          </nav>
          <Mark lecture slug={current.slug} />
        </div>
      </article>
      <Playlist current={current.slug} />
    </div>
  )
}

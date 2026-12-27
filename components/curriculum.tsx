'use client'
import Link from 'next/link'
import { useState } from 'react'
import { CheckCircle2, ChevronDown, ChevronRight, CodeXml, Search, SquarePlay } from 'lucide-react'
import { stages } from '@/content/roadmap'
import { sheets } from '@/content/sheets'
import { Meter, useSchool } from './progress'
import { ProblemList } from './problems'
import type { Lecture } from '@/lib/types'

function LectureLink({ item: l }: { item: Lecture }) {
  const { lectures, data } = useSchool()
  return (
    <Link className="row" href={'/lectures/' + l.slug}>
      <span className="font-mono text-xs text-muted">
        {String(lectures.indexOf(l) + 1).padStart(2, '0')}
      </span>
      {data.completed.includes(l.slug) ? (
        <CheckCircle2 aria-label="Completed" size={19} className="success" />
      ) : (
        <SquarePlay size={19} className="accent" />
      )}
      <span>
        {l.title}
        <small className="mt-1 block font-normal text-muted">{l.description}</small>
      </span>
      <ChevronRight className="ml-auto text-muted" size={17} />
    </Link>
  )
}
export function Lectures() {
  const { lectures, data } = useSchool()
  const [q, query] = useState('')
  const results = lectures.filter((l) =>
    [l.title, l.topic, l.description].join(' ').toLowerCase().includes(q.trim().toLowerCase()),
  )
  return (
    <>
      <div className="filters items-center justify-between">
        <label className="input max-w-lg">
          <Search size={18} />
          <input
            placeholder="Search lectures..."
            aria-label="Search lectures"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <span className="text-sm text-muted">
          {data.completed.length} / {lectures.length} completed
        </span>
      </div>
      {stages.map((s) => {
        const items = results.filter((l) => s.topics.includes(l.topic))
        return (
          items.length > 0 && (
            <section className="mt-8" key={s.id}>
              <h2 className="mb-4">{s.title}</h2>
              <div className="panel rows">
                {items.map((l) => (
                  <LectureLink key={l.slug} item={l} />
                ))}
              </div>
            </section>
          )
        )
      })}
      {!results.length && <div className="empty">No lectures found.</div>}
    </>
  )
}
export function Roadmap() {
  const { lectures, problems, data } = useSchool()
  return (
    <div className="roadmap">
      {stages.map((s, i) => {
        const items = lectures.filter((l) => s.topics.includes(l.topic))
        const done = items.filter((l) => data.completed.includes(l.slug)).length
        return (
          <section key={s.id} id={s.id}>
            <div className="stage">
              <span className="avatar">{i + 1}</span>
              <h2>{s.title}</h2>
              <span className="ml-auto text-sm text-muted">
                {done}/{items.length}
              </span>
            </div>
            <div className="panel rows">
              {s.topics.map((topic) => {
                const ls = items.filter((l) => l.topic === topic)
                const ps = problems.filter((p) => p.topics.includes(topic))
                const complete = ls.length > 0 && ls.every((l) => data.completed.includes(l.slug))
                return (
                  <details key={topic}>
                    <summary className="row">
                      {complete ? (
                        <CheckCircle2 size={17} className="success" />
                      ) : (
                        <span className="size-4 shrink-0 rounded-full border border-current text-muted" />
                      )}
                      {topic}
                      <ChevronDown className="ml-auto text-muted" size={18} />
                    </summary>
                    <div className="grid gap-1 px-5 pb-5 text-sm">
                      {ls.map((l) => (
                        <Link
                          className="flex items-center gap-2 rounded-lg p-2 hover:bg-hover accent"
                          key={l.slug}
                          href={'/lectures/' + l.slug}
                        >
                          <SquarePlay size={17} />
                          Lecture · {l.title}
                        </Link>
                      ))}
                      {ps.map((p) => (
                        <Link
                          key={p.slug}
                          href={'/problems/' + p.slug}
                          className="flex items-center gap-2 rounded-lg p-2 hover:bg-hover"
                        >
                          <CodeXml size={17} />
                          Practice · {p.title}
                          {data.solved.includes(p.slug) && (
                            <CheckCircle2 size={15} className="success" />
                          )}
                        </Link>
                      ))}
                    </div>
                  </details>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
export function Sheets() {
  const { problems, data } = useSchool()
  return (
    <div className="grid gap-5">
      {sheets.map((sheet, i) => {
        const items = sheet.items.flatMap((id) => problems.filter((p) => p.slug === id))
        const done = items.filter((p) => data.solved.includes(p.slug)).length
        return (
          <details className="panel sheet" key={sheet.title} open={i === 0}>
            <summary className="row">
              <div className="flex-1">
                <h3>{sheet.title}</h3>
                <Meter value={items.length ? (100 * done) / items.length : 0} />
              </div>
              <span className="text-sm text-muted">
                {done} / {items.length} solved
              </span>
              <ChevronDown size={18} />
            </summary>
            <ProblemList items={items} />
          </details>
        )
      })}
    </div>
  )
}

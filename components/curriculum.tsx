'use client'
import Link from 'next/link'
import { CheckCircle2, ChevronDown, CodeXml } from 'lucide-react'
import { stages } from '@/content/roadmap'
import { sheets } from '@/content/sheets'
import { Meter, useSchool } from './progress'
import { ProblemList } from './problems'

export function Roadmap() {
  const { problems, data } = useSchool()
  return (
    <div className="roadmap">
      {stages.map((s, i) => {
        const items = problems.filter((p) => p.topics.some((topic) => s.topics.includes(topic)))
        const done = items.filter((p) => data.solved.includes(p.slug)).length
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
                const ps = problems.filter((p) => p.topics.includes(topic))
                const complete = ps.length > 0 && ps.every((p) => data.solved.includes(p.slug))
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

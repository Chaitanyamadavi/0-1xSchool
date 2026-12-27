'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Bookmark, CheckCircle2, Search } from 'lucide-react'
import type { Problem } from '@/lib/types'
import { useSchool } from './progress'
import { Button } from './ui/button'

export function Save({ problem: p }: { problem: Problem }) {
  const { data, toggle } = useSchool()
  const saved = data.bookmarks.includes(p.slug)
  const label = (saved ? 'Remove bookmark for ' : 'Bookmark ') + p.title
  return (
    <Button
      title={label}
      aria-label={label}
      aria-pressed={saved}
      onClick={() => toggle('bookmarks', p.slug)}
      variant="ghost"
      size="icon"
      className="shrink-0 [&_svg]:size-[18px]"
    >
      <Bookmark className={saved ? 'accent' : ''} fill={saved ? 'currentColor' : 'none'} />
    </Button>
  )
}
export function Platform({ name }: { name: Problem['platform'] }) {
  return (
    <span className="platform">
      {name === 'Codeforces' ? (
        <svg viewBox="0 0 20 20" aria-hidden>
          <rect x="1" y="7" width="5" height="11" fill="#f4c64d" rx="1" />
          <rect x="7.5" y="2" width="5" height="16" rx="1" fill="#5c99ea" />
          <rect x="14" y="10" width="5" height="8" rx="1" fill="#f06464" />
        </svg>
      ) : name === 'LeetCode' ? (
        <svg viewBox="0 0 20 20" fill="none" strokeWidth="3" strokeLinecap="round" aria-hidden>
          <path d="M13 2 4 11q-1 1 0 3l4 4" stroke="currentColor" />
          <path d="M6 9q5-6 10-2M6 16q5 5 10 0" stroke="#ffb442" />
          <path d="M10 12h8" stroke="currentColor" />
        </svg>
      ) : (
        <b>C</b>
      )}
      {name}
    </span>
  )
}
export function Difficulty({ item }: { item: Problem }) {
  return (
    <span className={'difficulty ' + item.difficulty}>
      {item.difficulty}
      {item.rating ? ' · ' + item.rating : ''}
    </span>
  )
}
export function ProblemList({ items }: { items: Problem[] }) {
  const { data, problems } = useSchool()
  const mixed = problems.some((p) => !p.sample)
  return (
    <div className="panel rows">
      {items.map((p) => (
        <div key={p.slug} className="problem-row">
          <Link className="problem-link" href={'/problems/' + p.slug}>
            <span className="problem-title">
              {data.solved.includes(p.slug) && (
                <CheckCircle2 size={16} aria-label="Solved" className="success" />
              )}
              {p.title}
              {p.sample && mixed && <small className="text-muted">Sample</small>}
            </span>
            <Platform name={p.platform} />
            <Difficulty item={p} />
            <span className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </span>
          </Link>
          <Save problem={p} />
        </div>
      ))}
    </div>
  )
}
export function Archive({ saved = false }: { saved?: boolean }) {
  const { problems, data } = useSchool()
  const [q, query] = useState('')
  const [filters, set] = useState(['', '', '', ''])
  const [platform, level, tag, status] = filters
  const pool = problems.filter((p) => !saved || data.bookmarks.includes(p.slug))
  const results = pool.filter((p) => {
    const solved = data.solved.includes(p.slug)
    return (
      [p.title, ...p.tags, p.platform, ...p.topics, p.rating]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()) &&
      (!platform || p.platform === platform) &&
      (!level || p.difficulty === level) &&
      (!tag || p.tags.includes(tag)) &&
      (!status ||
        (status === 'Solved'
          ? solved
          : status === 'Unsolved'
            ? !solved
            : data.bookmarks.includes(p.slug)))
    )
  })
  const choices = [
    ['All platforms', ...new Set(pool.map((p) => p.platform))],
    ['All difficulties', 'Easy', 'Medium', 'Hard'],
    ['All topics', ...new Set(pool.flatMap((p) => p.tags).sort())],
    ['All statuses', 'Solved', 'Unsolved', ...(saved ? [] : ['Bookmarked'])],
  ]
  if (!pool.length)
    return (
      <div className="empty panel">
        {saved
          ? 'No bookmarks yet. Save problems using the bookmark icon.'
          : 'No problems published yet.'}
        {saved && (
          <Link href="/problems" className="accent mt-4 block">
            Browse problems →
          </Link>
        )}
      </div>
    )
  return (
    <>
      <div className="filters">
        <label className="input">
          <Search size={17} />
          <input
            aria-label="Find a problem"
            placeholder="Search problems..."
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        {choices.map(([label, ...opts], i) => (
          <select
            aria-label={label}
            key={label}
            value={filters[i]}
            onChange={(e) => set(filters.map((v, j) => (i === j ? e.target.value : v)))}
          >
            <option value="">{label}</option>
            {opts.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        ))}
      </div>
      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span aria-live="polite">
          {results.length} of {pool.length} problems
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            set(['', '', '', ''])
            query('')
          }}
        >
          Clear filters
        </Button>
      </div>
      {results.length ? (
        <ProblemList items={results} />
      ) : (
        <div className="empty panel">No problems match these filters.</div>
      )}
    </>
  )
}

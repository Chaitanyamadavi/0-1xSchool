import type { Catalog } from './types'

export type Progress = {
  version: 1
  completed: string[]
  solved: string[]
  bookmarks: string[]
  last: string | null
}
export const empty: Progress = { version: 1, completed: [], solved: [], bookmarks: [], last: null }

export function parseProgress(value: string, catalog: Catalog): Progress {
  const data = JSON.parse(value)
  if (data?.version !== 1 || !(data.last === null || typeof data.last === 'string'))
    throw new Error('Invalid progress file')
  const lectureIds = new Set(catalog.lectures.map((l) => l.slug))
  const problemIds = new Set(catalog.problems.map((p) => p.slug))
  function list(items: unknown, ids: Set<string>) {
    if (!Array.isArray(items) || items.some((id) => typeof id !== 'string'))
      throw new Error('Invalid progress list')
    return [...new Set<string>(items.filter((id) => ids.has(id)))]
  }
  return {
    version: 1,
    completed: list(data.completed, lectureIds),
    solved: list(data.solved, problemIds),
    bookmarks: list(data.bookmarks, problemIds),
    last: lectureIds.has(data.last) ? data.last : null,
  }
}

export function summary(data: Progress, { lectures, problems }: Catalog) {
  const total = lectures.length + problems.length
  const done = data.completed.length + data.solved.length
  const last = lectures.findIndex((l) => l.slug === data.last)
  const pending = [
    ...lectures.slice(Math.max(0, last)),
    ...lectures.slice(0, Math.max(0, last)),
  ].find((l) => !data.completed.includes(l.slug))
  return {
    percent: total ? Math.floor((100 * done) / total) : 0,
    done,
    total,
    resume: pending ?? lectures[last] ?? lectures[0],
  }
}

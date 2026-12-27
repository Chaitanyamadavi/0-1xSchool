import { sheets } from '@/content/sheets'
import { stages } from '@/content/roadmap'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import type { Lecture, Problem, Catalog } from './types'
import { driveUrls } from './drive'

function load<T extends Lecture | Problem>(folder: string) {
  const directory = join(process.cwd(), 'content', folder)
  return readdirSync(directory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.slice(0, -3)
      const source = readFileSync(join(directory, file), 'utf8').replaceAll('\r\n', '\n')
      const split = source.indexOf('\n---\n')
      if (split < 0 || !/^[a-z0-9-]+$/.test(slug))
        throw new Error('Check filename and header in ' + file)
      const meta: T = { ...JSON.parse(source.slice(0, split)), slug }
      const body = source.slice(split + 5).trim()
      if (!meta.title || !body) throw new Error('Missing title or body in ' + file)
      return { meta, body }
    })
}
export const lessons = load<Lecture>('lectures').sort((a, b) => a.meta.order - b.meta.order)
export const solutions = load<Problem>('problems')
export const catalog: Catalog = {
  lectures: lessons.map((item) => item.meta),
  problems: solutions.map((item) => item.meta),
}
for (const l of catalog.lectures) {
  if (l.drive) driveUrls(l.drive)
  if (
    !l.description ||
    !stages.some((stage) => stage.topics.includes(l.topic)) ||
    !Number.isFinite(l.order)
  )
    throw new Error('Check lecture ' + l.slug)
}
for (const p of catalog.problems) {
  if (
    !Array.isArray(p.tags) ||
    !p.tags.length ||
    !Array.isArray(p.topics) ||
    !p.topics.length ||
    !p.topics.every((topic) => catalog.lectures.some((l) => l.topic === topic)) ||
    !['Easy', 'Medium', 'Hard'].includes(p.difficulty) ||
    !['LeetCode', 'Codeforces', 'CSES'].includes(p.platform) ||
    !p.time ||
    !p.space ||
    !p.link.startsWith('https://')
  )
    throw new Error('Check problem ' + p.slug)
}

for (const sheet of sheets) {
  for (const slug of sheet.items) {
    if (!catalog.problems.some((p) => p.slug === slug))
      throw new Error('Missing problem ' + slug + ' in ' + sheet.title)
  }
}

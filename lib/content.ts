import { lectures } from '@/content/lectures'
import { sheets } from '@/content/sheets'
import { stages } from '@/content/roadmap'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import type { Problem, Catalog } from './types'
import { driveUrls } from './drive'

function loadProblems() {
  const folder = 'problems'
  const directory = join(process.cwd(), 'content', folder)
  return readdirSync(directory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.slice(0, -3)
      const source = readFileSync(join(directory, file), 'utf8').replaceAll('\r\n', '\n')
      const split = source.indexOf('\n---\n')
      if (split < 0 || !/^[a-z0-9-]+$/.test(slug))
        throw new Error('Check filename and header in ' + file)
      const meta: Problem = { ...JSON.parse(source.slice(0, split)), slug }
      const body = source.slice(split + 5).trim()
      if (!meta.title || !body) throw new Error('Missing title or body in ' + file)
      return { meta, body }
    })
}
export const solutions = loadProblems()
export const catalog: Catalog = {
  lectures,
  problems: solutions.map((item) => item.meta),
}
const previews = new Set(lectures.map((l) => driveUrls(l.drive).preview.split('?')[0]))
if (previews.size !== lectures.length) throw new Error('Duplicate lecture recording')

for (const p of catalog.problems) {
  if (
    !Array.isArray(p.tags) ||
    !p.tags.length ||
    !Array.isArray(p.topics) ||
    !p.topics.length ||
    !p.topics.every((topic) => stages.some((stage) => stage.topics.includes(topic))) ||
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

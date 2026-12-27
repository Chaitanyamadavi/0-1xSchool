import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { driveUrls } from '../lib/drive.ts'
import { parseProgress, summary, empty } from '../lib/progress.ts'
import { lectures } from '../content/lectures/index.ts'
import { stages } from '../content/roadmap/index.ts'
import { sheets } from '../content/sheets/index.ts'

function read(folder) {
  return readdirSync('content/' + folder)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const [meta, body] = readFileSync('content/' + folder + '/' + f, 'utf8')
        .replaceAll('\r\n', '\n')
        .split('\n---\n')
      assert.ok(body.includes('```cpp'), f)
      return { ...JSON.parse(meta), slug: f.slice(0, -3) }
    })
}

const problems = read('problems')
test('playlist contains distinct numbered Drive recordings in order', () => {
  const seen = new Set()
  let previous = 0
  for (const { slug, title, drive } of lectures) {
    assert.match(title, /^Lecture [0-9]{2,}$/)
    const number = Number(title.split(' ')[1])
    assert.ok(number > previous)
    previous = number
    assert.equal(slug, title.toLowerCase().replace(' ', '-'))
    const { preview, view } = driveUrls(drive)
    assert.equal(preview, view.replace('/view', '/preview'))
    assert.ok(!seen.has(preview))
    seen.add(preview)
  }
  assert.ok(seen.size >= 5)
})
test('progress from sample notes never marks a recording as completed', () => {
  const legacy = { ...empty, completed: ['intro'], last: 'intro', solved: [problems[0].slug] }
  const cleaned = parseProgress(JSON.stringify(legacy), { lectures, problems })
  assert.deepEqual(cleaned, { ...empty, solved: legacy.solved })
  assert.equal(summary(cleaned, { lectures, problems }).resume.slug, 'lecture-01')
})
test('roadmap topics have practice', () => {
  const topics = stages.flatMap((s) => s.topics)
  assert.equal(new Set(topics).size, topics.length)
  for (const topic of topics) {
    assert.ok(
      problems.some((p) => p.topics.includes(topic)),
      topic,
    )
  }
  for (const p of problems) for (const t of p.topics) assert.ok(topics.includes(t), p.title)
})
test('sheets have valid problems in difficulty order', () => {
  for (const s of sheets) {
    const levels = s.items.map((id) =>
      ['Easy', 'Medium', 'Hard'].indexOf(problems.find((p) => p.slug === id).difficulty),
    )
    assert.deepEqual(levels, [...levels].sort())
  }
})
test('Drive sharing URLs are normalized and resource keys preserved', () => {
  const root = 'https://drive.google.com/file/d/abc_-123/'
  for (const url of [
    root + 'view?usp=sharing',
    root + 'preview',
    'https://drive.google.com/open?id=abc_-123',
  ]) {
    assert.deepEqual(driveUrls(url), { preview: root + 'preview', view: root + 'view' })
  }
  assert.equal(driveUrls(root + 'view?resourcekey=xyz').preview, root + 'preview?resourcekey=xyz')
  for (const url of [
    'https://evil.example/file/d/X',
    'https://drive.google.com/drive/folders/x',
    'https://drive.google.com/open?id=../',
  ])
    assert.throws(() => driveUrls(url))
})
test('progress import validates structure and deduplicates known entries', () => {
  const catalog = { lectures, problems }
  const slug = problems[0].slug
  const data = { ...empty, bookmarks: [slug], last: lectures[0].slug }
  assert.deepEqual(
    parseProgress(JSON.stringify({ ...data, bookmarks: [slug, slug, 'unknown'] }), catalog),
    data,
  )
  for (const value of ['{}', 'bad', JSON.stringify({ ...data, solved: [1] })])
    assert.throws(() => parseProgress(value, catalog))
})
test('resume keeps current lesson, advances and wraps to the first gap', () => {
  const catalog = { lectures: [{ slug: 'one' }, { slug: 'two' }], problems: [] }
  const current = { ...empty, last: 'two' }
  assert.equal(summary(current, catalog).resume.slug, 'two')
  const partial = summary({ ...current, completed: ['two'] }, catalog)
  assert.equal(partial.resume.slug, 'one')
  assert.equal(partial.percent, 50)
  assert.equal(summary({ ...current, completed: ['one', 'two'] }, catalog).percent, 100)
})

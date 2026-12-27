import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { catalog, lessons } from '@/lib/content'
import { Mark, Video } from '@/components/actions'
import { ProblemList } from '@/components/problems'
import { Markdown } from '@/components/markdown'
export const dynamicParams = false
export const generateStaticParams = () => lessons.map(({ meta }) => ({ slug: meta.slug }))
type Props = { params: Promise<{ slug: string }> }
async function lesson({ params }: Props) {
  const { slug } = await params
  return lessons.find((l) => l.meta.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const { meta } = await lesson(props)
  return { title: meta.title, description: meta.description }
}
export default async function Page(props: Props) {
  const { meta: l, body } = await lesson(props)
  const i = catalog.lectures.indexOf(l)
  const [prev, next] = [catalog.lectures[i - 1], catalog.lectures[i + 1]]
  const practice = catalog.problems.filter((p) => p.topics.includes(l.topic))
  return (
    <article className="reading">
      <div className="mb-3 font-mono text-sm accent">
        Lecture {String(i + 1).padStart(2, '0')} / {catalog.lectures.length}
      </div>
      <h1>{l.title}</h1>
      <p className="lead">{l.description}</p>
      {l.drive ? (
        <Video key={l.drive} url={l.drive} title={l.title} />
      ) : (
        <div className="panel row text-muted">
          <BookOpen size={18} />
          Notes available now. The recording hasn’t been added yet.
        </div>
      )}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0!">Lecture notes</h2>
        <Mark lecture slug={l.slug} />
      </div>
      <Markdown body={body} />
      {practice.length > 0 && (
        <>
          <h2>Related practice</h2>
          <ProblemList items={practice} />
        </>
      )}
      <nav
        aria-label="Lecture navigation"
        className="mt-8 flex justify-between gap-5 border-t border-line pt-6 text-sm"
      >
        <Link href={prev ? '/lectures/' + prev.slug : '/lectures'} className="text-link">
          <span className="accent mb-1 flex items-center gap-1">
            <ArrowLeft size={15} />
            Previous
          </span>
          {prev?.title ?? 'All lectures'}
        </Link>
        <Link href={next ? '/lectures/' + next.slug : '/sheets'} className="text-link text-right">
          <span className="accent mb-1 flex items-center justify-end gap-1">
            Next
            <ArrowRight size={15} />
          </span>
          {next?.title ?? 'Practice Sheets'}
        </Link>
      </nav>
    </article>
  )
}

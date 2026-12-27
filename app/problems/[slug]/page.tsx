import { notFound } from 'next/navigation'
import { solutions } from '@/lib/content'
import { Mark } from '@/components/actions'
import { Platform, Difficulty, Save } from '@/components/problems'
import { Markdown } from '@/components/markdown'
import { ExternalLink } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
export const dynamicParams = false
export const generateStaticParams = () => solutions.map(({ meta }) => ({ slug: meta.slug }))
type Props = { params: Promise<{ slug: string }> }
async function problem({ params }: Props) {
  const { slug } = await params
  return solutions.find((p) => p.meta.slug === slug) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const { meta: p } = await problem(props)
  return {
    title: p.title,
    description:
      p.title + ' on ' + p.platform + ' with a C++ approach, source code and complexity analysis.',
  }
}
export default async function Page(props: Props) {
  const { meta: p, body } = await problem(props)
  return (
    <article className="reading">
      <div className="mb-4 flex flex-wrap items-center gap-4 text-sm">
        <Platform name={p.platform} />
        <Difficulty item={p} />
        {p.sample && <span className="text-muted">Sample solution</span>}
      </div>
      <h1>{p.title}</h1>
      <div className="tags mt-4">
        {p.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="my-7 flex flex-wrap items-center gap-3">
        <a
          className={buttonVariants({ variant: 'outline' })}
          href={p.link}
          target="_blank"
          rel="noreferrer"
        >
          Original problem <ExternalLink />
        </a>
        <Mark slug={p.slug} />
        <Save problem={p} />
      </div>
      <h2>Solution approach</h2>
      <Markdown body={body} />
      <h2>Complexity</h2>
      <div className="mt-4 flex flex-wrap gap-6">
        Time <code className="accent">{p.time}</code>Space <code className="accent">{p.space}</code>
      </div>
    </article>
  )
}

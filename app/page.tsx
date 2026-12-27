'use client'
import Link from 'next/link'
import {
  Play,
  Map,
  ArrowRight,
  CircleCheck,
  BookOpen,
  SquarePlay,
  CodeXml,
  ChevronRight,
} from 'lucide-react'
import { Meter, useSchool } from '@/components/progress'
import { buttonVariants } from '@/components/ui/button'
import { ProblemList } from '@/components/problems'
import { stages } from '@/content/roadmap'

function Section({ title, href, icon: Icon }: { title: string; href: string; icon: typeof Play }) {
  return (
    <div className="section-head">
      <h2>
        <Icon />
        {title}
      </h2>
      <Link href={href}>
        View all <ArrowRight size={16} />
      </Link>
    </div>
  )
}
export default function Home() {
  const { lectures, problems, data, resume, percent } = useSchool()
  const featured = lectures.filter((l) => l.featured).slice(0, 3)
  return (
    <>
      <section className="hero">
        <h1>
          From Zero to One,
          <br />
          <span>One Problem at a Time.</span>
        </h1>
        <p>
          Learn C++ and competitive programming through recorded lectures, clear explanations, and
          curated problems.
        </p>
        <div className="flex flex-wrap gap-3">
          {resume && (
            <Link className={buttonVariants()} href={'/lectures/' + resume.slug}>
              <Play fill="currentColor" />
              Continue Learning
            </Link>
          )}
          <Link className={buttonVariants({ variant: 'outline' })} href="/roadmap">
            <Map />
            View Roadmap
          </Link>
        </div>
      </section>
      <Link href="/progress" className="mobile mt-5 items-center gap-3 text-sm font-medium">
        Your progress{' '}
        <div className="flex-1 [&_.meter]:my-0">
          <Meter value={percent} />
        </div>
        <span className="accent">{percent}%</span>
      </Link>
      <Section title="Featured Lectures" icon={SquarePlay} href="/lectures" />
      <div className="lecture-grid">
        {featured.map((l, i) => (
          <Link className="lecture-card panel" key={l.slug} href={'/lectures/' + l.slug}>
            <div className={'art art-' + i}>
              <span />
              <div className="play">
                <Play size={13} fill="currentColor" />
              </div>
            </div>
            <div className="card-body">
              <div className="flex items-center justify-between gap-2">
                <small>Lecture {String(lectures.indexOf(l) + 1).padStart(2, '0')}</small>
                {data.completed.includes(l.slug) ? (
                  <CircleCheck size={16} className="success" />
                ) : (
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <BookOpen size={14} />
                    {l.duration ?? 'Notes'}
                  </span>
                )}
              </div>
              <h3>{l.title}</h3>
            </div>
          </Link>
        ))}
      </div>
      <Section title="Featured Problems" icon={CodeXml} href="/problems" />
      <ProblemList items={problems.filter((p) => p.featured).slice(0, 4)} />
      <Section title="Learning Roadmap" icon={Map} href="/roadmap" />
      <div className="panel rows">
        {stages.map((s, i) => (
          <Link key={s.id} href={'/roadmap#' + s.id} className="row">
            <span className="accent font-mono">0{i + 1}</span>
            {s.title}
            <ChevronRight className="ml-auto" size={16} />
          </Link>
        ))}
      </div>
    </>
  )
}

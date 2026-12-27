import { profiles, projects } from '@/content/instructor'
import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
export const metadata = { title: 'About Chaitanya Madavi' }
export default function Page() {
  return (
    <article className="reading">
      <div className="art art-0 mb-7 max-h-56 rounded-xl">
        <span />
      </div>
      <p className="accent mb-2 font-mono text-sm">Instructor</p>
      <h1>Chaitanya Madavi</h1>
      <div className="prose">
        <p>
          I teach C++ and competitive programming. In my tuition classes, we start with small
          examples, trace what the program does and then look for a way to handle larger inputs.
        </p>
        <p>
          I built 0-1xSchool so you can revisit those lessons at your own pace. Try each practice
          problem before opening the solution. When you compare approaches, pay attention to what
          each one stores and how much work it repeats.
        </p>
      </div>
      <h2>Profiles</h2>
      <div className="flex flex-wrap gap-3">
        {Object.entries(profiles)
          .filter(([, link]) => link)
          .map(([name, link]) => (
            <a
              key={name}
              href={link}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              {name}
              <ArrowUpRight />
            </a>
          ))}
      </div>
      <h2>Projects</h2>
      {projects.map((p) => (
        <a
          className="panel row mb-3 hover:bg-hover"
          href={p.url}
          key={p.name}
          target="_blank"
          rel="noreferrer"
        >
          <span>
            {p.name}
            <span className="mt-1 block font-normal text-muted">{p.description}</span>
          </span>
          <ArrowUpRight size={19} className="ml-auto" />
        </a>
      ))}
    </article>
  )
}

import { Roadmap } from '@/components/curriculum'
export const metadata = { title: 'Learning Roadmap' }
export default function Page() {
  return (
    <>
      <h1>Learning Roadmap</h1>
      <p className="lead">
        Expand a topic to find practice problems. Solve all its problems to check it off.
      </p>
      <Roadmap />
    </>
  )
}

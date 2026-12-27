import { Roadmap } from '@/components/curriculum'
export const metadata = { title: 'Learning Roadmap' }
export default function Page() {
  return (
    <>
      <h1>Learning Roadmap</h1>
      <p className="lead">
        Expand each topic to find its lectures and practice problems. Finish the lectures to check
        off a topic.
      </p>
      <Roadmap />
    </>
  )
}

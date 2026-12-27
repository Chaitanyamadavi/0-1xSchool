import { Archive } from '@/components/problems'
import { catalog } from '@/lib/content'
export const metadata = { title: 'Problem Archive' }
export default function Page() {
  return (
    <>
      <h1>Problem Archive</h1>
      <p className="lead">
        Explore solutions from Codeforces, LeetCode and CSES.{' '}
        {catalog.problems.some((p) => p.sample) &&
          'Sample entries illustrate the format while the instructor’s solutions are being added.'}
      </p>
      <Archive />
    </>
  )
}

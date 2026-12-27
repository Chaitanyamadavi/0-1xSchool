import { Lectures } from '@/components/curriculum'
export const metadata = { title: 'Lectures' }
export default function Page() {
  return (
    <>
      <h1>Lectures</h1>
      <p className="lead">
        Start with your first C++ program and work up to dynamic programming and graphs.
      </p>
      <Lectures />
    </>
  )
}

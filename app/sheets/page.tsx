import { Sheets } from '@/components/curriculum'
export const metadata = { title: 'Practice Sheets' }
export default function Page() {
  return (
    <>
      <h1>Practice Sheets</h1>
      <p className="lead">
        Choose a topic and work from easy problems to harder ones. Solving a problem updates every
        sheet it appears on.
      </p>
      <Sheets />
    </>
  )
}

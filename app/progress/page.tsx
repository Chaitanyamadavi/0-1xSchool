import { ProgressPage } from '@/components/transfer'
export const metadata = { title: 'My Progress' }
export default function Page() {
  return (
    <>
      <h1>My Progress</h1>
      <p className="lead">
        Progress is saved in this browser. Export a JSON backup before switching devices or clearing
        your browsing data.
      </p>
      <ProgressPage />
    </>
  )
}

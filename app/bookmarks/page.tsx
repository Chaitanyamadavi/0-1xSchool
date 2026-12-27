import { Archive } from '@/components/problems'
export const metadata = { title: 'Bookmarks' }
export default function Page() {
  return (
    <>
      <h1>Bookmarks</h1>
      <p className="lead">Problems you’ve saved on this device.</p>
      <Archive saved />
    </>
  )
}

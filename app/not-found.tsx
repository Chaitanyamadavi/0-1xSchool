import Link from 'next/link'
export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="lead">This page may have moved or hasn’t been published yet.</p>
      <Link className="accent" href="/">
        Back home →
      </Link>
    </>
  )
}

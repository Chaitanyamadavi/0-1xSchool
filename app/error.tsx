'use client'
import { Button } from '@/components/ui/button'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div role="alert">
      <h1>Couldn’t load this page</h1>
      <p className="lead">Check your connection and try again.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}

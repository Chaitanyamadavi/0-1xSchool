import { LoaderCircle } from 'lucide-react'
export default function Loading() {
  return (
    <div role="status" className="flex items-center justify-center gap-2 p-12 text-muted">
      <LoaderCircle className="animate-spin" size={20} />
      Loading…
    </div>
  )
}

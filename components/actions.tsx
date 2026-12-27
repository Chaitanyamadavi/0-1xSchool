'use client'
import { useSchool } from './progress'
import { Button } from './ui/button'
import {
  Check,
  CheckCircle,
  Copy,
  ExternalLink,
  Maximize,
  Minimize,
  LoaderCircle,
} from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { driveUrls } from '@/lib/drive'
export function Mark({ slug, lecture = false }: { slug: string; lecture?: boolean }) {
  const { data, toggle, visit } = useSchool()
  useEffect(() => {
    if (lecture) visit(slug)
  }, [slug, lecture, visit])
  const field = lecture ? 'completed' : 'solved'
  const done = data[field].includes(slug)
  return (
    <Button
      aria-pressed={done}
      variant={done ? 'outline' : 'default'}
      onClick={() => toggle(field, slug)}
    >
      <CheckCircle className={done ? 'success' : ''} />
      {done ? (lecture ? 'Completed' : 'Solved') : lecture ? 'Mark as completed' : 'Mark as solved'}
    </Button>
  )
}
export function CopyCode({ code }: { code: string }) {
  const [state, set] = useState('Copy code')
  useEffect(() => {
    if (state !== 'Copy code') {
      const timer = setTimeout(() => set('Copy code'), 2500)
      return () => clearTimeout(timer)
    }
  }, [state])
  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-xs text-slate-300 hover:bg-white/10 hover:text-white"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code)
          set('Copied')
        } catch {
          set('Select code to copy')
        }
      }}
    >
      {state === 'Copied' ? <Check /> : <Copy />}
      {state}
    </Button>
  )
}
export function Video({ url, title }: { url: string; title: string }) {
  const { preview, view } = driveUrls(url)
  const ref = useRef<HTMLDivElement>(null)
  const [expanded, expand] = useState(false)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const change = () => expand(!!document.fullscreenElement)
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') expand(false)
    }
    document.addEventListener('fullscreenchange', change)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', change)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  async function fullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (expanded) expand(false)
    else
      try {
        await ref.current!.requestFullscreen()
      } catch {
        expand(true)
      }
  }
  return (
    <div ref={ref} className={'player panel' + (expanded ? ' expanded' : '')}>
      <div className="relative min-h-0 flex-1">
        {!loaded && (
          <LoaderCircle
            role="status"
            aria-label="Loading video"
            className="absolute top-1/2 left-1/2 animate-spin"
          />
        )}
        <iframe
          title={title}
          src={preview}
          loading="lazy"
          allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="relative h-full w-full"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className="flex items-center justify-between p-2 pl-4 text-sm">
        <a
          href={view}
          className="accent inline-flex items-center gap-2"
          target="_blank"
          rel="noreferrer"
        >
          Open in Google Drive <ExternalLink size={15} />
        </a>
        <Button
          size="icon"
          variant="ghost"
          aria-label={expanded ? 'Exit fullscreen' : 'Fullscreen'}
          onClick={fullscreen}
        >
          {expanded ? <Minimize /> : <Maximize />}
        </Button>
      </div>
    </div>
  )
}

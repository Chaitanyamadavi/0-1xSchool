'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  House,
  SquarePlay,
  CodeXml,
  Map,
  Layers,
  Bookmark,
  ChartNoAxesColumn,
  Search,
  Sun,
  Moon,
  Github,
  PanelLeft,
  Menu,
  X,
  ArrowUpRight,
  ChevronRight,
  UserRound,
} from 'lucide-react'
import { Button } from './ui/button'
import { useSchool, Meter } from './progress'

const pages = [
  { title: 'Home', url: '/', icon: House },
  { title: 'Lectures', url: '/lectures', icon: SquarePlay },
  { title: 'Problem Archive', url: '/problems', icon: CodeXml },
  { title: 'Roadmap', url: '/roadmap', icon: Map },
  { title: 'Practice Sheets', url: '/sheets', icon: Layers },
  { title: 'Bookmarks', url: '/bookmarks', icon: Bookmark },
  { title: 'My Progress', url: '/progress', icon: ChartNoAxesColumn },
  { title: 'About', url: '/about', icon: UserRound },
]
function Logo() {
  return (
    <Link className="logo" href="/">
      <Image unoptimized src="/icon.svg" width={32} height={32} alt="" />
      0-1xSchool
    </Link>
  )
}
function Sidebar({ close }: { close?: () => void }) {
  const path = usePathname()
  const { data, lectures, problems, percent } = useSchool()
  return (
    <div
      className="sidebar"
      onClick={(e) => {
        if ((e.target as Element).closest('a')) close?.()
      }}
    >
      <div className="side-head">
        <Logo />
        {close && (
          <Dialog.Close aria-label="Close menu">
            <X size={20} />
          </Dialog.Close>
        )}
      </div>
      <nav aria-label="Main navigation">
        {pages.map(({ title, url, icon: Icon }, i) => (
          <div key={url}>
            {i === 5 && <hr />}
            <Link
              aria-current={path === url || path.startsWith(url + '/') ? 'page' : undefined}
              href={url}
            >
              <Icon />
              {title}
            </Link>
          </div>
        ))}
      </nav>
      <Link href="/progress" className="progress-box">
        <div className="flex items-center justify-between font-medium text-foreground">
          Your progress <span className="accent">{percent}%</span>
        </div>
        <Meter value={percent} />
        <div className="flex items-center gap-2">
          <SquarePlay size={15} />
          {data.completed.length} / {lectures.length} lectures
        </div>
        <div className="mt-2 flex items-center gap-2">
          <CodeXml size={15} />
          {data.solved.length} / {problems.length} problems
        </div>
      </Link>
      <Link className="instructor" href="/about">
        <span className="avatar">CM</span>
        <span>
          Chaitanya Madavi<small>Instructor</small>
        </span>
        <ArrowUpRight size={16} className="ml-auto text-muted" />
      </Link>
    </div>
  )
}
function SearchDialog({ close }: { close: () => void }) {
  const [query, setQuery] = useState('')
  const { lectures, problems } = useSchool()
  const q = query.trim().toLowerCase()
  const items = [
    ...lectures.map((l) => ({
      ...l,
      url: '/lectures/' + l.slug,
      subtitle: 'Lecture',
      icon: SquarePlay,
      terms: 'lecture ' + l.slug.split('-')[1].replace(/^0/, ''),
    })),
    ...problems.map((p) => ({
      ...p,
      url: '/problems/' + p.slug,
      subtitle: p.platform,
      icon: CodeXml,
      terms: [...p.tags, p.platform, ...p.topics].join(' '),
    })),
  ].filter((item) => (item.title + ' ' + item.terms).toLowerCase().includes(q))
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="overlay" />
      <Dialog.Content className="search-dialog" aria-describedby={undefined}>
        <Dialog.Title className="sr-only">Search lectures and problems</Dialog.Title>
        <div className="flex items-center gap-3 border-b border-line p-4">
          <Search size={20} />
          <input
            autoFocus
            className="min-w-0 flex-1 outline-none"
            placeholder="Search lectures and problems..."
            aria-label="Search lectures and problems"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter')
                e.currentTarget.closest('[role=dialog]')?.querySelector('a')?.click()
            }}
          />
          <Dialog.Close aria-label="Close search">
            <X size={18} />
          </Dialog.Close>
        </div>
        <div className="max-h-[58dvh] overflow-auto p-2">
          {items.map(({ url, title, icon: Icon, subtitle }) => (
            <Link
              key={url}
              className="flex items-center gap-3 rounded-lg p-3 text-sm hover:bg-hover focus:bg-hover"
              href={url}
              onClick={close}
            >
              <Icon className="accent shrink-0" size={17} />
              {title}
              <span className="ml-auto text-xs text-muted">{subtitle}</span>
            </Link>
          ))}
          {!items.length && <p className="empty">No matches. Try another title or topic.</p>}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  )
}
export function Shell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [search, setSearch] = useState(false)
  const path = usePathname()
  const current = pages.find((p) => p.url === path || path.startsWith(p.url + '/'))
  const { lectures, problems } = useSchool()
  const detail = (current?.url === '/lectures' ? lectures : problems).find(
    (item) => current?.url + '/' + item.slug === path,
  )
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMobile(false)
        setSearch((s) => !s)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  function theme() {
    const root = document.documentElement
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {}
  }
  return (
    <div className={'shell' + (collapsed ? ' collapsed' : '')}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside>
        <Sidebar />
      </aside>
      <header>
        <div className="topbar">
          <Button
            variant="ghost"
            size="icon"
            className="desktop [&_svg]:size-[19px]"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
            aria-expanded={!collapsed}
          >
            <PanelLeft />
          </Button>
          <span className="desktop divider" />
          <Link className="desktop text-sm font-medium" href={current?.url ?? '/'}>
            {current?.title ?? 'Home'}
          </Link>
          {detail && (
            <>
              <ChevronRight className="desktop text-muted" size={14} />
              <span className="desktop max-w-[22vw] truncate text-sm text-muted">
                {detail.title}
              </span>
            </>
          )}
          <Dialog.Root open={mobile} onOpenChange={setMobile}>
            <Dialog.Trigger className="mobile" aria-label="Open menu">
              <Menu size={22} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="overlay" />
              <Dialog.Content className="drawer" aria-describedby={undefined}>
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <Sidebar close={() => setMobile(false)} />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <span className="mobile">
            <Logo />
          </span>
          <Dialog.Root open={search} onOpenChange={setSearch}>
            <Dialog.Trigger className="search-trigger" aria-label="Search">
              <Search size={17} />
              <span>Search lectures, problems...</span>
              <kbd>⌘ K</kbd>
            </Dialog.Trigger>
            <SearchDialog close={() => setSearch(false)} />
          </Dialog.Root>
          <span className="divider desktop" />
          <a
            className="icon-link"
            href="https://github.com/Chaitanyamadavi/0-1xSchool"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
          >
            <Github size={20} />
          </a>
          <button className="icon-link" onClick={theme} aria-label="Toggle light and dark theme">
            <Sun className="sun" size={20} />
            <Moon className="moon" size={20} />
          </button>
        </div>
      </header>
      <main id="main">{children}</main>
    </div>
  )
}

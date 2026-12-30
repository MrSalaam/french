'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'

type Tab = { href: string; label: string; match: string[]; icon: ReactNode }

const svg = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

const TABS: Tab[] = [
  { href: '/', label: 'Learn', match: ['/', '/learn', '/placement', '/assessment', '/exam', '/session'], icon: svg(<><path d="M4 11.5 12 4l8 7.5" /><path d="M6 10v9h12v-9" /><path d="M10 19v-5h4v5" /></>) },
  { href: '/curriculum', label: 'Course map', match: ['/curriculum'], icon: svg(<><circle cx="6" cy="6" r="2.2" /><circle cx="18" cy="12" r="2.2" /><circle cx="6" cy="18" r="2.2" /><path d="M8 6h5a3 3 0 0 1 3 3v1M16 14v1a3 3 0 0 1-3 3H8" /></>) },
  { href: '/practice', label: 'Practice', match: ['/practice', '/listening', '/reading', '/vocabulary', '/grammar', '/conjugation', '/dictation', '/sounds', '/canada', '/cards', '/dictionary', '/match', '/build', '/daily', '/writing', '/speaking', '/mock'], icon: svg(<><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z" /><path d="M14 7l3 3" /></>) },
  { href: '/dashboard', label: 'Progress', match: ['/dashboard', '/settings'], icon: svg(<><path d="M5 20V11M12 20V4M19 20v-6" /></>) },
]

type Pill = { href: string; label: string }
/** A second row of buttons for each area, so every page in it is a tap away. `exact` areas show only on their own pages, not inside a lesson or exam. */
const AREAS: { name: string; exact?: boolean; pills: Pill[] }[] = [
  {
    name: 'Practice',
    pills: [
      { href: '/practice', label: 'All practice' },
      { href: '/listening', label: 'Listening' },
      { href: '/reading', label: 'Reading' },
      { href: '/vocabulary', label: 'Vocabulary' },
      { href: '/mock', label: 'Mock exams' },
      { href: '/writing', label: 'Writing' },
      { href: '/speaking', label: 'Speaking' },
      { href: '/daily', label: 'Daily challenge' },
      { href: '/match', label: 'Match' },
      { href: '/build', label: 'Sentence builder' },
      { href: '/dictionary', label: 'Dictionary' },
      { href: '/cards', label: 'Flashcards' },
      { href: '/conjugation', label: 'Conjugation' },
      { href: '/dictation', label: 'Dictation' },
      { href: '/sounds', label: 'Sounds' },
      { href: '/canada', label: 'Life in Canada' },
      { href: '/grammar', label: 'Grammar' },
    ],
  },
  {
    name: 'Course',
    exact: true,
    pills: [
      { href: '/', label: 'Next lesson' },
      { href: '/session', label: 'Today’s session' },
      { href: '/curriculum', label: 'Course map' },
      { href: '/placement', label: 'Placement test' },
    ],
  },
  {
    name: 'Progress',
    pills: [
      { href: '/dashboard', label: 'Progress' },
      { href: '/settings', label: 'Settings' },
    ],
  },
]
const onPill = (p: Pill, pathname: string) => (p.href === '/' ? pathname === '/' : pathname === p.href || pathname.startsWith(p.href + '/'))

function isActive(tab: Tab, pathname: string) {
  if (tab.href === '/') return pathname === '/' || tab.match.slice(1).some((m) => pathname === m || pathname.startsWith(m + '/'))
  return tab.match.some((m) => pathname === m || pathname.startsWith(m + '/'))
}

/** The brand mark: a metro-line roundel. */
function Roundel() {
  return (
    <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sun font-chunk text-2xl text-sun-ink">
      É
    </span>
  )
}

/**
 * The pages of the area you are in. On a computer they are a vertical list beside the page, pinned as you scroll;
 * on a phone, where a tall list would push the page off screen, they are a row of buttons above it.
 */
export function AreaShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const area = AREAS.find((a) => a.pills.some((p) => (a.exact ? pathname === p.href : onPill(p, pathname))))
  if (!area) return <div className="rise pt-4">{children}</div>
  return (
    <div className="lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-10">
      <nav aria-label={area.name} className="sticky top-[3.4rem] z-20 -mx-4 mb-6 bg-bg/90 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:hidden">
        <ul className="flex gap-2 overflow-x-auto">
          {area.pills.map((t) => {
            const on = onPill(t, pathname)
            return (
              <li key={t.href} className="shrink-0">
                <Link
                  href={t.href}
                  aria-current={on ? 'page' : undefined}
                  className={`flex min-h-10 items-center rounded-full px-4 text-sm font-semibold ${on ? 'bg-accent text-accent-ink' : 'border border-line bg-surface text-ink-2 hover:text-ink'}`}
                >
                  {t.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <aside className="hidden lg:block">
        <nav aria-label={area.name} className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pb-6">
          <p className="mb-2 px-3 text-sm font-semibold text-ink-3">{area.name}</p>
          <ul className="space-y-1">
            {area.pills.map((t) => {
              const on = onPill(t, pathname)
              return (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    aria-current={on ? 'page' : undefined}
                    className={`flex min-h-10 items-center rounded-xl px-3 text-[0.95rem] font-semibold ${on ? 'bg-accent text-accent-ink' : 'text-ink-2 hover:bg-surface hover:text-ink'}`}
                  >
                    {t.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      <div className="rise min-w-0 pt-4">{children}</div>
    </div>
  )
}

/**
 * The learning area's navigation. On a computer: a rail down the left, with the course's four places and your account.
 * On a phone: a slim top bar and a bottom tab bar within thumb reach.
 */
export function LearnHeader({ name }: { name: string }) {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.replace('/login')
    router.refresh()
  }

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-brand p-5 text-white lg:flex">
        <Link href="/" aria-label="École, learning home" className="flex items-center gap-3 rounded-2xl p-1">
          <Roundel />
          <span className="font-chunk text-2xl">École</span>
        </Link>
        <nav aria-label="Learning" className="mt-8 flex flex-1 flex-col gap-1.5">
          {TABS.map((t) => {
            const active = isActive(t, pathname)
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 text-base font-semibold ${active ? 'bg-white text-neutral-900' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
              >
                {t.icon}
                {t.label}
              </Link>
            )
          })}
        </nav>
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="truncate text-sm font-semibold">{name}</p>
          <div className="mt-2 flex items-center justify-between text-sm text-white/75">
            <Link href="/settings" className="hover:text-white">Settings</Link>
            <button onClick={logout} className="hover:text-white">Log out</button>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between bg-brand px-4 py-2.5 text-white lg:hidden">
        <Link href="/" aria-label="École, learning home" className="flex items-center gap-2.5">
          <Roundel />
          <span className="font-chunk text-xl">École</span>
        </Link>
        <button onClick={logout} title={`Log out ${name}`} className="rounded-full px-3 py-2 text-sm font-semibold text-white/80 hover:text-white">
          Log out
        </button>
      </header>

      <nav aria-label="Learning" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-4 px-2">
          {TABS.map((t) => {
            const active = isActive(t, pathname)
            return (
              <li key={t.href}>
                <Link href={t.href} aria-current={active ? 'page' : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${active ? 'text-accent' : 'text-ink-3'}`}>
                  <span className={`flex h-8 w-14 items-center justify-center rounded-full ${active ? 'bg-accent-soft' : ''}`}>{t.icon}</span>
                  {t.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

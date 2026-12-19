'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { ReactNode } from 'react'

type Tab = { href: string; label: string; match: string[]; icon: ReactNode }

const svg = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

const TABS: Tab[] = [
  { href: '/', label: 'Learn', match: ['/', '/learn', '/placement', '/assessment', '/exam'], icon: svg(<><path d="M4 11.5 12 4l8 7.5" /><path d="M6 10v9h12v-9" /><path d="M10 19v-5h4v5" /></>) },
  { href: '/curriculum', label: 'Course map', match: ['/curriculum'], icon: svg(<><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2Z" /><path d="M9 4v14M15 6v14" /></>) },
  { href: '/practice', label: 'Practice', match: ['/practice', '/listening', '/reading', '/vocabulary', '/grammar', '/conjugation', '/dictation', '/sounds', '/canada', '/cards'], icon: svg(<><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z" /><path d="M14 7l3 3" /></>) },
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

/**
 * The learning area's navigation. On a computer: a slim top bar, with a red rule under the current page as a teacher
 * would underline a heading. On a phone: a bottom tab bar within thumb reach.
 */
export function LearnHeader({ name }: { name: string }) {
  const pathname = usePathname()
  const router = useRouter()

  const area = AREAS.find((a) => a.pills.some((p) => (a.exact ? pathname === p.href : onPill(p, pathname))))

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.replace('/login')
    router.refresh()
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/" className="py-3.5 font-display text-2xl font-semibold tracking-tight" aria-label="École, learning home">
            École
          </Link>
          <nav aria-label="Learning" className="hidden items-stretch gap-1 sm:flex">
            {TABS.map((t) => {
              const active = isActive(t, pathname)
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center border-b-2 px-3 text-[0.9375rem] font-medium ${active ? 'border-danger text-ink' : 'border-transparent text-ink-2 hover:text-ink'}`}
                >
                  {t.label}
                </Link>
              )
            })}
          </nav>
          <button onClick={logout} title={`Log out ${name}`} className="rounded-lg px-2 py-2 text-sm text-ink-2 hover:text-ink">
            Log out
          </button>
        </div>
        {area && (
          <nav aria-label={area.name} className="border-t border-line">
            <ul className="mx-auto flex max-w-4xl gap-2 overflow-x-auto px-4 py-2 sm:px-8">
              {area.pills.map((t) => {
                const on = onPill(t, pathname)
                return (
                  <li key={t.href} className="shrink-0">
                    <Link
                      href={t.href}
                      aria-current={on ? 'page' : undefined}
                      className={`flex min-h-9 items-center rounded-full px-3.5 text-sm font-medium ${on ? 'bg-accent text-accent-ink' : 'bg-surface-2 text-ink-2 hover:text-ink'}`}
                    >
                      {t.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </header>

      <nav aria-label="Learning" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {TABS.map((t) => {
            const active = isActive(t, pathname)
            return (
              <li key={t.href}>
                <Link href={t.href} aria-current={active ? 'page' : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-medium ${active ? 'text-accent' : 'text-ink-3'}`}>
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

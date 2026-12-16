'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

/** Slim top bar for the learning experience: no sidebar, only the few places a learner needs. */
export function LearnHeader({ name }: { name: string }) {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.replace('/login')
    router.refresh()
  }

  const link = (href: string, label: string) => {
    const inPractice = href === '/practice' && ['/listening', '/reading', '/vocabulary', '/grammar'].some((p) => pathname === p || pathname.startsWith(p + '/'))
    const active = pathname === href || (href !== '/' && pathname.startsWith(href + '/')) || inPractice
    return (
      <Link
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`rounded-lg px-3 py-1.5 text-sm font-medium ${active ? 'bg-accent-soft text-accent' : 'text-ink-2 hover:bg-surface-2'}`}
      >
        {label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="font-display text-xl font-semibold" aria-label="École, learning home">
          École
        </Link>
        <nav aria-label="Learning" className="flex flex-wrap items-center justify-end gap-1">
          {link('/', 'Learn')}
          {link('/curriculum', 'Course map')}
          {link('/practice', 'Practice')}
          <Link href="/dashboard" className="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-2 hover:bg-surface-2">
            Progress
          </Link>
          <button
            onClick={logout}
            title={`Log out ${name}`}
            className="ml-1 rounded-lg px-3 py-1.5 text-sm text-ink-2 underline underline-offset-2 hover:text-ink"
          >
            Log out
          </button>
        </nav>
      </div>
    </header>
  )
}

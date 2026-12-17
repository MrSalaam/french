'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { NAV } from './nav'

export function Sidebar({ name }: { name: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.replace('/login')
    router.refresh()
  }

  const list = (
    <nav aria-label="Main" className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-2">
      {NAV.map((item) => {
        if (item.phase) {
          return (
            <span key={item.href} aria-disabled="true" className="flex min-h-10 items-center justify-between rounded-lg px-3 py-2 text-ink-3">
              {item.label}
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-medium">Soon</span>
            </span>
          )
        }
        const active = pathname === item.href || pathname.startsWith(item.href + '/')
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={active ? 'page' : undefined}
            className={`flex min-h-10 items-center rounded-lg px-3 py-2 font-medium ${item.href === '/' ? 'mb-2 border border-line bg-surface text-ink hover:bg-surface-2' : active ? 'bg-accent-soft text-accent' : 'text-ink-2 hover:bg-surface-2'}`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <>
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden">
        <span className="font-display text-2xl font-semibold tracking-tight">École</span>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[57px] z-10 flex flex-col overflow-y-auto bg-surface lg:hidden">
          {list}
          <AccountRow name={name} onLogout={logout} />
        </div>
      )}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-surface lg:flex">
        <div className="px-6 py-5">
          <p className="font-display text-2xl font-semibold tracking-tight">École</p>
          <p className="text-sm text-ink-3">French for the TCF Canada</p>
        </div>
        {list}
        <AccountRow name={name} onLogout={logout} />
      </aside>
    </>
  )
}

function AccountRow({ name, onLogout }: { name: string; onLogout: () => void }) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-line px-5 py-4">
      <span className="truncate font-medium">{name}</span>
      <button onClick={onLogout} className="text-ink-2 underline underline-offset-4 hover:text-ink">
        Log out
      </button>
    </div>
  )
}

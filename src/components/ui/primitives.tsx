import type { ButtonHTMLAttributes, ReactNode } from 'react'
import Link from 'next/link'

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cx('rounded-2xl border border-line bg-surface p-5 sm:p-6', className)}>{children}</section>
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-chunk text-4xl text-ink sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-ink-3">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}

// Pill buttons, as on the public pages: flat fills, no shadows.
const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-base font-semibold transition-colors duration-150 select-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'
const buttonTone = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-deep',
  secondary: 'border border-line bg-surface text-ink hover:bg-surface-2',
  sun: 'bg-sun text-sun-ink hover:brightness-95',
  white: 'bg-white text-[#002fa6] hover:bg-white/90',
}

export function Button({ tone = 'primary', className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof buttonTone }) {
  return <button {...p} className={cx(buttonBase, buttonTone[tone], className)} />
}

export function ButtonLink({ href, tone = 'primary', children, className }: { href: string; tone?: keyof typeof buttonTone; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx(buttonBase, buttonTone[tone], className)}>
      {children}
    </Link>
  )
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} className="h-3 overflow-hidden rounded-full bg-surface-2 ring-1 ring-inset ring-line">
      <div className="h-full min-w-3 rounded-full bg-accent transition-[width] duration-500" style={{ width: `${v}%` }} />
    </div>
  )
}

/** A circular progress meter with something written in the middle. */
export function ProgressRing({ value, label, size = 96, children, track = 'var(--surface-2)', bar = 'var(--accent)' }: { value: number; label: string; size?: number; children?: ReactNode; track?: string; bar?: string }) {
  const v = Math.max(0, Math.min(100, value))
  const stroke = Math.max(8, Math.round(size / 10))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={bar}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v / 100)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">{children}</div>
    </div>
  )
}

export function Chip({ children, tone = 'plain' }: { children: ReactNode; tone?: 'plain' | 'accent' | 'ok' | 'danger' | 'marker' | 'sun' }) {
  const t = {
    plain: 'bg-surface-2 text-ink-2',
    accent: 'bg-accent-soft text-accent',
    ok: 'bg-ok-soft text-ok',
    danger: 'bg-danger-soft text-danger',
    marker: 'bg-sun text-sun-ink',
    sun: 'bg-sun text-sun-ink',
  }[tone]
  return <span className={cx('inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold', t)}>{children}</span>
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div>
      <p className="text-sm text-ink-3">{label}</p>
      <p className="font-chunk mt-0.5 text-3xl tabular-nums text-ink">{value}</p>
      {hint && <p className="text-xs text-ink-3">{hint}</p>}
    </div>
  )
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong p-5 text-sm">
      <p className="font-semibold text-ink">{title}</p>
      {children && <p className="mt-1 text-ink-3">{children}</p>}
    </div>
  )
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-10 items-center gap-1 rounded-full text-sm font-semibold text-ink-2 hover:text-ink">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m15 6-6 6 6 6" />
      </svg>
      {children}
    </Link>
  )
}

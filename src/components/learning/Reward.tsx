'use client'

import { useCallback, useState } from 'react'
import { sfx, sfxMuted, setSfxMuted } from '@/lib/sfx'

export interface Reward {
  awarded: number
  total: number
  level: { level: number; xp: number; into: number; span: number; percent: number }
  leveledUp: boolean
  questsDone: { id: string; title: string; bonus: number }[]
}

export interface PracticeReport {
  kind: 'card' | 'review' | 'quiz' | 'listen' | 'dictation' | 'flash' | 'sounds' | 'match' | 'build'
  ok: boolean
  combo?: number
  accentOnly?: boolean
  fr?: string
  en?: string
}

/**
 * Report one answer to the server, play the right or wrong sound, and keep the reward for display.
 * Reporting never blocks the exercise: if the network fails the student simply carries on.
 */
export function useReward() {
  const [last, setLast] = useState<(Reward & { key: number }) | null>(null)

  const report = useCallback(async (r: PracticeReport): Promise<Reward | null> => {
    if (r.ok) sfx.right(r.combo ?? 0)
    else sfx.wrong()
    try {
      const res = await fetch('/api/practice/result', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(r) })
      if (!res.ok) return null
      const reward = (await res.json()) as Reward
      setLast({ ...reward, key: Date.now() })
      if (reward.leveledUp) window.setTimeout(() => sfx.levelUp(), 350)
      return reward
    } catch {
      return null
    }
  }, [])

  return { last, report }
}

/** "+10 XP" floating up from where it is placed. */
export function XpPop({ reward }: { reward: (Reward & { key: number }) | null }) {
  if (!reward || reward.awarded <= 0) return null
  return (
    <span key={reward.key} aria-hidden="true" className="xp-pop pointer-events-none absolute -top-2 right-2 rounded-full bg-sun px-3 py-1 text-sm font-semibold text-sun-ink">
      +{reward.awarded} XP
    </span>
  )
}

const COLOURS = ['#002fa6', '#ffc800', '#8cb1ff', '#15803d', '#b91c1c', '#ffffff']

/** Falls once and is gone. Positions come from the piece number, so the same screen always renders the same way. */
export function Confetti() {
  return (
    <div aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{ left: `${(i * 37) % 100}%`, background: COLOURS[i % COLOURS.length], animationDelay: `${(i % 9) * 0.12}s`, animationDuration: `${2.2 + (i % 5) * 0.25}s` }}
        />
      ))}
    </div>
  )
}

/** A small switch for game sounds. */
export function SoundToggle() {
  const [muted, setMuted] = useState(() => (typeof window === 'undefined' ? false : sfxMuted()))
  return (
    <button
      type="button"
      aria-pressed={muted}
      aria-label={muted ? 'Turn game sounds on' : 'Turn game sounds off'}
      onClick={() => {
        setSfxMuted(!muted)
        setMuted(!muted)
      }}
      className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink-2 hover:text-ink"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {muted ? <path d="m16 9 5 6M21 9l-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
      </svg>
    </button>
  )
}

// Points and levels. Pure functions, so the rules are testable and the same on every screen.

/** XP needed to reach a level: 100, 300, 600, 1000… (level 1 starts at 0). */
export const xpForLevel = (level: number) => 50 * level * (level - 1)

export interface LevelInfo {
  level: number
  xp: number
  /** XP earned inside the current level. */
  into: number
  /** XP the current level spans. */
  span: number
  percent: number
}

export function levelFor(xp: number): LevelInfo {
  const safe = Math.max(0, Math.floor(xp))
  let level = Math.max(1, Math.floor((1 + Math.sqrt(1 + safe / 12.5)) / 2))
  while (xpForLevel(level + 1) <= safe) level++
  while (level > 1 && xpForLevel(level) > safe) level--
  const start = xpForLevel(level)
  const span = xpForLevel(level + 1) - start
  const into = safe - start
  return { level, xp: safe, into, span, percent: Math.round((into / span) * 100) }
}

export type PracticeKind = 'card' | 'review' | 'quiz' | 'listen' | 'dictation' | 'flash' | 'sounds' | 'match' | 'build'

const BASE: Record<PracticeKind, number> = { card: 5, review: 5, quiz: 10, listen: 8, dictation: 15, flash: 4, sounds: 6, match: 6, build: 10 }
const REVIEW_GRADE: Record<string, number> = { again: 1, hard: 3, good: 5, easy: 6 }

/** XP for one answer. A wrong answer still earns a little, because trying is what we want to reward. */
export function xpForAnswer(kind: PracticeKind, ok: boolean, opts: { grade?: string; combo?: number; accentOnly?: boolean } = {}): number {
  if (kind === 'review' && opts.grade) return REVIEW_GRADE[opts.grade] ?? 3
  if (!ok) return 1
  const base = opts.accentOnly ? Math.ceil(BASE[kind] / 2) : BASE[kind]
  // A run of correct answers adds up to +5.
  return base + Math.min(5, Math.max(0, Math.floor(opts.combo ?? 0)))
}

/** The most practice XP one day can earn, so a script cannot inflate the score. Lessons and exams are not capped. */
export const DAILY_PRACTICE_CAP = 800

/** Seconds of study a practice answer counts for, towards the daily goal and the streak. */
export const SECONDS_PER_ANSWER: Record<PracticeKind, number> = { card: 12, review: 12, quiz: 25, listen: 15, dictation: 40, flash: 8, sounds: 12, match: 10, build: 25 }

import { describe, expect, it } from 'vitest'
import { nextLessonId, percentComplete, resolveLessonStates, type FlatLesson } from '@/domain/curriculum'
import { computeStreak } from '@/domain/streak'
import { loginSchema, registerSchema, settingsSchema } from '@/domain/validation'
import { rateLimit, resetRateLimits } from '@/lib/rate-limit'
import { hashToken, newSessionToken } from '@/lib/auth/tokens'

const lessons: FlatLesson[] = [
  { id: 'a', stageOrder: 1, moduleOrder: 1, order: 1 },
  { id: 'b', stageOrder: 1, moduleOrder: 1, order: 2 },
  { id: 'c', stageOrder: 1, moduleOrder: 2, order: 1 },
  { id: 'd', stageOrder: 2, moduleOrder: 1, order: 1 },
]

describe('lesson prerequisites', () => {
  it('unlocks only the first lesson for a new student', () => {
    const s = resolveLessonStates(lessons, new Map(), 80)
    expect([s.get('a'), s.get('b'), s.get('c'), s.get('d')]).toEqual(['AVAILABLE', 'LOCKED', 'LOCKED', 'LOCKED'])
  })

  it('unlocks the next lesson once the previous one is passed at the threshold', () => {
    const p = new Map([['a', { status: 'COMPLETED' as const, bestScore: 85 }]])
    const s = resolveLessonStates(lessons, p, 80)
    expect(s.get('a')).toBe('COMPLETED')
    expect(s.get('b')).toBe('AVAILABLE')
    expect(s.get('c')).toBe('LOCKED')
  })

  it('does not unlock when completed below the mastery threshold', () => {
    const p = new Map([['a', { status: 'COMPLETED' as const, bestScore: 60 }]])
    const s = resolveLessonStates(lessons, p, 80)
    expect(s.get('a')).toBe('AVAILABLE')
    expect(s.get('b')).toBe('LOCKED')
  })

  it('does not let a later lesson skip an unfinished earlier one', () => {
    const p = new Map([['c', { status: 'COMPLETED' as const, bestScore: 100 }]])
    const s = resolveLessonStates(lessons, p, 80)
    expect(s.get('a')).toBe('AVAILABLE')
    expect(s.get('c')).toBe('COMPLETED') // stored result is kept…
    expect(nextLessonId(lessons, s)).toBe('a') // …but the student is still sent to the earliest gap
  })

  it('placement unlocks earlier stages', () => {
    const s = resolveLessonStates(lessons, new Map(), 80, 2)
    expect(s.get('a')).toBe('COMPLETED')
    expect(s.get('d')).toBe('AVAILABLE')
  })

  it('reports in-progress state and percentage', () => {
    const p = new Map([['a', { status: 'IN_PROGRESS' as const, bestScore: 0 }]])
    const s = resolveLessonStates(lessons, p, 80)
    expect(s.get('a')).toBe('IN_PROGRESS')
    expect(percentComplete(s)).toBe(0)
    expect(percentComplete(resolveLessonStates(lessons, new Map(), 80, 3))).toBe(100)
  })

  it('has no next lesson when everything is done', () => {
    const s = resolveLessonStates(lessons, new Map(), 80, 99)
    expect(nextLessonId(lessons, s)).toBeNull()
  })
})

describe('study streak', () => {
  const d = (s: string) => new Date(`${s}T10:00:00Z`)
  it('counts consecutive days ending today', () => {
    expect(computeStreak([d('2026-12-09'), d('2026-12-10'), d('2026-12-11')], d('2026-12-11'))).toBe(3)
  })
  it('keeps the streak alive if today has not been studied yet', () => {
    expect(computeStreak([d('2026-12-09'), d('2026-12-10')], d('2026-12-11'))).toBe(2)
  })
  it('breaks on a missed day', () => {
    expect(computeStreak([d('2026-12-08'), d('2026-12-11')], d('2026-12-11'))).toBe(1)
  })
  it('is zero with no sessions or a stale last session', () => {
    expect(computeStreak([], d('2026-12-11'))).toBe(0)
    expect(computeStreak([d('2026-12-01')], d('2026-12-11'))).toBe(0)
  })
})

describe('input validation', () => {
  it('normalises email and enforces password rules', () => {
    const ok = registerSchema.parse({ email: '  Ada@Example.COM ', password: 'abcdefghi1', displayName: 'Ada' })
    expect(ok.email).toBe('ada@example.com')
    expect(registerSchema.safeParse({ email: 'a@b.co', password: 'short1', displayName: 'A' }).success).toBe(false)
    expect(registerSchema.safeParse({ email: 'a@b.co', password: 'onlyletterslong', displayName: 'A' }).success).toBe(false)
  })
  it('rejects malformed login and out-of-range settings', () => {
    expect(loginSchema.safeParse({ email: 'nope', password: 'x' }).success).toBe(false)
    const base = { dailyGoalMinutes: 120, newWordsPerDay: 10, masteryThreshold: 80, targetNclc: 7, examDate: null }
    expect(settingsSchema.safeParse(base).success).toBe(true)
    expect(settingsSchema.safeParse({ ...base, masteryThreshold: 20 }).success).toBe(false)
    expect(settingsSchema.safeParse({ ...base, examDate: 'tomorrow' }).success).toBe(false)
  })
})

describe('infrastructure primitives', () => {
  it('rate limiter blocks after the limit and recovers after the window', () => {
    resetRateLimits()
    for (let i = 0; i < 3; i++) expect(rateLimit('k', 3, 1000, 0).ok).toBe(true)
    expect(rateLimit('k', 3, 1000, 10).ok).toBe(false)
    expect(rateLimit('k', 3, 1000, 1001).ok).toBe(true)
  })
  it('session tokens are random and hashed deterministically', () => {
    const t = newSessionToken()
    expect(t).not.toBe(newSessionToken())
    expect(hashToken(t)).toBe(hashToken(t))
    expect(hashToken(t)).not.toContain(t)
  })
})

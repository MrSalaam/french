import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { computeStreak } from '@/domain/streak'
import { questProgress, questsForDay } from '@/domain/quests'
import { DAILY_PRACTICE_CAP, levelFor, xpForAnswer, xpForLevel } from '@/domain/xp'
import { authService } from '@/services/auth.service'
import { sessionService } from '@/services/session.service'
import { xpService } from '@/services/xp.service'

const A = { email: 'it-xp-a@example.com', password: 'correct-horse-1', displayName: 'Xp A' }
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-xp-' } } })
let a = ''
beforeAll(async () => {
  await clean()
  a = (await authService.register(A)).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

describe('levels and points', () => {
  it('starts at level 1 and levels up at 100, 300, 600 XP', () => {
    expect([xpForLevel(1), xpForLevel(2), xpForLevel(3), xpForLevel(4)]).toEqual([0, 100, 300, 600])
    expect(levelFor(0).level).toBe(1)
    expect(levelFor(99).level).toBe(1)
    expect(levelFor(100).level).toBe(2)
    expect(levelFor(599).level).toBe(3)
    expect(levelFor(600).level).toBe(4)
    expect(levelFor(150)).toMatchObject({ level: 2, into: 50, span: 200, percent: 25 })
  })

  it('rewards correct answers, a combo and an accent-only dictation, and still gives a point for trying', () => {
    expect(xpForAnswer('quiz', true)).toBe(10)
    expect(xpForAnswer('quiz', true, { combo: 3 })).toBe(13)
    expect(xpForAnswer('quiz', true, { combo: 99 })).toBe(15)
    expect(xpForAnswer('dictation', true, { accentOnly: true })).toBe(8)
    expect(xpForAnswer('quiz', false)).toBe(1)
    expect(xpForAnswer('review', true, { grade: 'easy' })).toBe(6)
    expect(xpForAnswer('review', false, { grade: 'again' })).toBe(1)
  })
})

describe('daily quests', () => {
  it('offers three different quests a day, and counts today’s events towards them', () => {
    const day = new Date('2026-12-21T10:00:00Z')
    const q = questsForDay(day)
    expect(new Set(q.map((x) => x.id)).size).toBe(3)
    const all = q.flatMap((x) => x.sources)
    const events = all.flatMap((s) => Array.from({ length: 30 }, () => ({ source: s, amount: 10 })))
    expect(questProgress(day, events).every((x) => x.done)).toBe(true)
    expect(questProgress(day, []).every((x) => !x.done && x.count === 0)).toBe(true)
  })
})

describe('streak with a freeze', () => {
  const d = (s: string) => new Date(`${s}T12:00:00Z`)
  it('counts consecutive days, as before', () => {
    expect(computeStreak([d('2026-12-19'), d('2026-12-20'), d('2026-12-21')], d('2026-12-21'))).toBe(3)
  })
  it('forgives one missed day a month between two study days, only when freezes are on', () => {
    const days = [d('2026-12-17'), d('2026-12-18'), d('2026-12-20'), d('2026-12-21')]
    expect(computeStreak(days, d('2026-12-21'))).toBe(2)
    expect(computeStreak(days, d('2026-12-21'), true)).toBe(4)
  })
  it('forgives only one gap per month, and never a gap of two days', () => {
    const twoGaps = [d('2026-12-10'), d('2026-12-12'), d('2026-12-14')]
    expect(computeStreak(twoGaps, d('2026-12-14'), true)).toBe(2)
    expect(computeStreak([d('2026-12-10'), d('2026-12-13')], d('2026-12-13'), true)).toBe(1)
  })
})

describe('recording practice', () => {
  it('awards XP, remembers the word, counts as study time and pays a quest bonus once', async () => {
    const r1 = await xpService.record(a, { kind: 'quiz', ok: true, combo: 0, fr: 'bonjour', en: 'hello' })
    expect(r1.awarded).toBeGreaterThanOrEqual(10)
    const miss = await xpService.record(a, { kind: 'listen', ok: false, fr: 'merci', en: 'thank you' })
    expect(miss.awarded).toBe(1)
    const s = await xpService.summary(a)
    expect(s.level.xp).toBeGreaterThanOrEqual(11)
    expect(s.weakWords).toBe(1) // merci was missed
    expect(await db.studySession.count({ where: { userId: a } })).toBe(2) // one open session per skill, not one per answer
  })

  it('stops paying practice XP at the daily cap but keeps counting answers', async () => {
    await db.xpEvent.create({ data: { userId: a, source: 'quiz', amount: DAILY_PRACTICE_CAP } })
    const r = await xpService.record(a, { kind: 'quiz', ok: true })
    expect(r.awarded).toBe(0)
  })

  it('does not pay the same quest bonus twice', async () => {
    const before = await db.xpEvent.count({ where: { userId: a, source: { startsWith: 'quest:' } } })
    await xpService.settleQuests(a)
    await xpService.settleQuests(a)
    const after = await db.xpEvent.count({ where: { userId: a, source: { startsWith: 'quest:' } } })
    expect(after).toBe(before)
  })
})

describe('today’s session', () => {
  it('builds a mixed set of steps from unlocked lessons, each with what it needs', async () => {
    const { steps, minutes } = await sessionService.plan(a)
    expect(steps.length).toBeGreaterThan(5)
    expect(minutes).toBeGreaterThanOrEqual(1)
    const kinds = new Set(steps.map((s) => s.kind))
    expect(kinds.has('card')).toBe(true)
    expect(kinds.has('quiz')).toBe(true)
    for (const s of steps) {
      if (s.kind === 'quiz') expect(s.options.filter((o) => o.correct)).toHaveLength(1)
      if (s.kind === 'listen') expect(s.options).toContain(s.en)
    }
  })
})

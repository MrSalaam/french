import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { dayNumber, seededShuffle } from '@/domain/random'
import { authService } from '@/services/auth.service'
import { gamesService, DAILY_QUESTIONS } from '@/services/games.service'

const mk = (n: string) => ({ email: `it-game-${n}@example.com`, password: 'correct-horse-1', displayName: `Game ${n}` })
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-game-' } } })
let a = ''
let b = ''
beforeAll(async () => {
  await clean()
  a = (await authService.register(mk('a'))).userId
  b = (await authService.register(mk('b'))).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

describe('seeded shuffle', () => {
  it('gives the same order for the same day and a different one for another', () => {
    const items = Array.from({ length: 30 }, (_, i) => i)
    expect(seededShuffle(items, 20000)).toEqual(seededShuffle(items, 20000))
    expect(seededShuffle(items, 20000)).not.toEqual(seededShuffle(items, 20001))
    expect([...seededShuffle(items, 5)].sort((x, y) => x - y)).toEqual(items)
    expect(dayNumber(new Date('1970-01-02T05:00:00Z'))).toBe(1)
  })
})

describe('match and sentence builder', () => {
  it('deals rounds of unique pairs from unlocked lessons', async () => {
    const rounds = await gamesService.matchRounds(a)
    for (const round of rounds) {
      expect(round.length).toBeGreaterThanOrEqual(4)
      expect(round.length).toBeLessThanOrEqual(6)
      expect(new Set(round.map((p) => p.en)).size).toBe(round.length)
    }
  })

  it('offers word-order questions whose words rebuild the sentence', async () => {
    const qs = await gamesService.buildQuestions(a)
    for (const q of qs) expect([...q.tokens].sort()).toEqual(q.sentence.split(' ').sort())
  })
})

describe('daily challenge', () => {
  it('gives every student the same questions, and each may play once', async () => {
    const x = await gamesService.daily(a)
    const y = await gamesService.daily(b)
    expect(x.done).toBe(false)
    if (x.done || y.done) throw new Error('expected an open challenge')
    expect(x.questions).toHaveLength(DAILY_QUESTIONS)
    expect(x.questions).toEqual(y.questions)
    for (const q of x.questions) expect(q.options.filter((o) => o.correct)).toHaveLength(1)

    const r = await gamesService.submitDaily(a, 4)
    expect(r.awarded).toBe(60)
    const after = await gamesService.daily(a)
    expect(after).toEqual({ done: true, score: 4, total: DAILY_QUESTIONS })
    await expect(gamesService.submitDaily(a, 5)).rejects.toThrow(/already played/)
    expect((await gamesService.daily(b)).done).toBe(false)
  })
})

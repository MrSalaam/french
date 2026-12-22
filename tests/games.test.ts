import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { normaliseAnswer } from '@/domain/grading'
import { gameLevel } from '@/domain/levels'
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
    const { rounds, level } = await gamesService.matchRounds(a)
    expect(level.band).toBe('A1')
    for (const round of rounds) {
      expect(round.length).toBeGreaterThanOrEqual(4)
      expect(round.length).toBeLessThanOrEqual(level.pairs)
      expect(new Set(round.map((p) => p.en)).size).toBe(round.length)
    }
  })

  it('offers word-order questions whose words rebuild the sentence', async () => {
    const qs = await gamesService.buildQuestions(a)
    for (const q of qs) {
      // Punctuation may be its own word or attached to one; either way the words must be the sentence's words.
      const words = (x: string[]) => x.map((t) => normaliseAnswer(t)).filter(Boolean).sort()
      expect(words(q.tokens)).toEqual(words(q.sentence.split(' ')))
    }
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

describe('difficulty follows the student stage', () => {
  it('uses bigger rounds, longer words and harder bands at higher stages', () => {
    const levels = [1, 2, 3, 4, 5, 6].map(gameLevel)
    expect(levels.map((l) => l.band)).toEqual(['A1', 'A1', 'A2', 'A2', 'B1', 'B1'])
    expect(levels[0].pairs).toBeLessThan(levels[2].pairs)
    expect(levels[2].pairs).toBeLessThan(levels[4].pairs)
    expect(levels[0].maxFr).toBeLessThan(levels[4].maxFr)
  })

  it('deals the daily challenge from the own band of the student, the same for students in the same band', async () => {
    await db.userProfile.update({ where: { userId: b }, data: { currentStage: 5 } })
    const low = await gamesService.daily((await authService.register(mk('d'))).userId)
    const high = await gamesService.daily(b)
    if (low.done || high.done) throw new Error('expected open challenges')
    expect(low.band).toBe('A1')
    expect(high.band).toBe('B1')
    expect(high.questions.map((q) => q.prompt)).not.toEqual(low.questions.map((q) => q.prompt))
    const c = (await authService.register(mk('c'))).userId
    const same = await gamesService.daily(c)
    if (same.done) throw new Error('expected an open challenge')
    expect(same.questions).toEqual(low.questions)
  })
})


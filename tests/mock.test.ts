import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { MOCK_LADDER, MOCK_SECONDS, MOCK_SET_SIZE, composeLabSet } from '@/domain/lab'
import type { Answer } from '@/domain/grading'
import { assessmentService } from '@/services/assessment.service'
import { authService } from '@/services/auth.service'
import { labService } from '@/services/lab.service'
import type { PublicQuestion } from '@/services/attempt-grading'

const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-mock-' } } })
let a = ''
beforeAll(async () => {
  await clean()
  a = (await authService.register({ email: 'it-mock-a@example.com', password: 'correct-horse-1', displayName: 'Mock A' })).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

async function answers(questions: PublicQuestion[], rightUpTo: string): Promise<Record<string, Answer>> {
  const order = ['A1', 'A2', 'B1', 'B2']
  const rows = await db.question.findMany({ where: { id: { in: questions.map((q) => q.id) } }, include: { options: true } })
  const out: Record<string, Answer> = {}
  for (const q of rows) {
    const right = order.indexOf(q.level ?? '') <= order.indexOf(rightUpTo)
    out[q.id] = { optionId: q.options.find((o) => o.isCorrect === right)!.id }
  }
  return out
}

describe('mock exam shape', () => {
  it('has the real paper’s 39 questions and time limits', () => {
    expect(MOCK_SET_SIZE).toBe(39)
    expect(MOCK_SECONDS).toEqual({ listening: 2100, reading: 3600 })
  })

  it('draws the ladder per level, easiest first', () => {
    const pool = (['A1', 'A2', 'B1', 'B2'] as const).flatMap((level) => Array.from({ length: 21 }, (_, i) => ({ id: `${level}-${i}`, level })))
    const set = composeLabSet(pool, new Set(), Math.random, MOCK_LADDER)
    expect(set).toHaveLength(39)
    expect(new Set(set.map((q) => q.id)).size).toBe(39)
    expect(Object.fromEntries(['A1', 'A2', 'B1', 'B2'].map((l) => [l, set.filter((q) => q.level === l).length]))).toEqual(MOCK_LADDER)
    const levels = set.map((q) => q.level)
    expect(levels).toEqual([...levels].sort())
  })
})

describe.each(['listening', 'reading'] as const)('%s mock exam', (skill) => {
  it('builds a 39-question paper on the real clock, grades it, and keeps it in the mock history, not the lab history', async () => {
    const start = await labService.start(a, skill, true)
    expect(start.questions).toHaveLength(39)
    expect(start.timeLimitSeconds).toBe(MOCK_SECONDS[skill])
    const stored = await db.assessmentAttempt.findUniqueOrThrow({ where: { id: start.attemptId } })
    expect(stored.kind).toBe('MOCK')

    const r = await assessmentService.submit(a, start.attemptId, await answers(start.questions, 'B1'))
    expect(r).toMatchObject({ kind: 'MOCK', total: 39, estimatedLevel: 'B1' })
    expect(r.scorePercent).toBe(Math.round(((8 + 10 + 11) / 39) * 100))

    const mocks = await labService.mockHistory(a, skill)
    expect(mocks).toHaveLength(1)
    expect(mocks[0]).toMatchObject({ level: 'B1' })
    expect(mocks[0].tally).toMatchObject({ A1: { correct: 8, total: 8 }, B2: { correct: 0, total: 10 } })
    expect(await labService.history(a, skill)).toHaveLength(0)
    expect(await db.xpEvent.count({ where: { userId: a, source: 'assessment', amount: 150 } })).toBeGreaterThanOrEqual(1)
  })

  it('does not hand out the same paper twice when fresh questions remain', async () => {
    const first = await labService.start(a, skill, true)
    const second = await labService.start(a, skill, true)
    const overlap = first.questions.filter((q) => second.questions.some((x) => x.id === q.id))
    // 21 questions per level and 8 to 11 asked: two papers can share at most what the level holds.
    expect(overlap.length).toBeLessThan(39)
  })
})

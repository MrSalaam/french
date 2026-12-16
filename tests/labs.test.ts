import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { LAB_LADDER, LAB_SECONDS } from '@/domain/lab'
import type { Answer } from '@/domain/grading'
import { assessmentService } from '@/services/assessment.service'
import { authService } from '@/services/auth.service'
import { labService } from '@/services/lab.service'
import type { PublicQuestion } from '@/services/attempt-grading'

const A = { email: 'it-lab-a@example.com', password: 'correct-horse-1', displayName: 'Lab A' }
const B = { email: 'it-lab-b@example.com', password: 'another-pass-22', displayName: 'Lab B' }
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-lab-' } } })
let a = ''
let b = ''

beforeAll(async () => {
  await clean()
  a = (await authService.register(A)).userId
  b = (await authService.register(B)).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

async function answers(questions: PublicQuestion[], mode: 'right' | 'wrong' | 'blank', rightBelow?: string): Promise<Record<string, Answer>> {
  const rows = await db.question.findMany({ where: { id: { in: questions.map((q) => q.id) } }, include: { options: true } })
  const out: Record<string, Answer> = {}
  for (const q of rows) {
    if (mode === 'blank') continue
    const wantRight = mode === 'right' || (rightBelow ? ['A1', 'A2', 'B1', 'B2'].indexOf(q.level ?? '') < ['A1', 'A2', 'B1', 'B2'].indexOf(rightBelow) : false)
    const opt = q.options.find((o) => o.isCorrect === wantRight)!
    out[q.id] = { optionId: opt.id }
  }
  return out
}

describe.each(['listening', 'reading'] as const)('%s lab', (skill) => {
  it('builds a ten-question ladder set, easiest first, with no answers revealed', async () => {
    const start = await labService.start(a, skill)
    expect(start.questions).toHaveLength(10)
    expect(start.timeLimitSeconds).toBe(LAB_SECONDS[skill])

    const rows = await db.question.findMany({ where: { id: { in: start.questions.map((q) => q.id) } } })
    const level = new Map(rows.map((r) => [r.id, r.level]))
    const levels = start.questions.map((q) => level.get(q.id))
    expect(levels).toEqual(['A1', 'A1', 'A2', 'A2', 'A2', 'B1', 'B1', 'B1', 'B2', 'B2'])
    expect(Object.fromEntries(['A1', 'A2', 'B1', 'B2'].map((l) => [l, levels.filter((x) => x === l).length]))).toEqual(LAB_LADDER)

    for (const q of start.questions) {
      expect(q.options).toHaveLength(4)
      expect(Object.keys(q)).not.toContain('explanation')
      expect(JSON.stringify(q)).not.toContain('isCorrect')
      if (skill === 'listening') expect(q.audioText).toBeTruthy()
      else expect(q.context).toBeTruthy()
    }
    const stored = await db.assessmentAttempt.findUniqueOrThrow({ where: { id: start.attemptId } })
    expect(stored).toMatchObject({ kind: 'LAB', skill, userId: a })
  })

  it('grades on the server: all right is B2 and 100%, all wrong is below A1', async () => {
    const good = await labService.start(a, skill)
    const r = await assessmentService.submit(a, good.attemptId, await answers(good.questions, 'right'))
    expect(r).toMatchObject({ kind: 'LAB', skill, scorePercent: 100, estimatedLevel: 'B2' })

    const bad = await labService.start(a, skill)
    const w = await assessmentService.submit(a, bad.attemptId, await answers(bad.questions, 'wrong'))
    expect(w).toMatchObject({ scorePercent: 0, estimatedLevel: 'Below A1' })

    const none = await labService.start(a, skill)
    expect(await assessmentService.submit(a, none.attemptId, {})).toMatchObject({ scorePercent: 0, estimatedLevel: 'Below A1' })
  })

  it('estimates the level reached when the student is right on easier levels only', async () => {
    const s = await labService.start(a, skill)
    const r = await assessmentService.submit(a, s.attemptId, await answers(s.questions, 'wrong', 'B1')) // right on A1 and A2
    expect(r).toMatchObject({ estimatedLevel: 'A2', scorePercent: 50 })
    if (r.kind === 'LAB') expect(r.tally.A2).toEqual({ correct: 3, total: 3 })
  })

  it('accepts one submission per attempt and hides it from other students', async () => {
    const s = await labService.start(a, skill)
    await assessmentService.submit(a, s.attemptId, await answers(s.questions, 'right'))
    await expect(assessmentService.submit(a, s.attemptId, {})).rejects.toMatchObject({ status: 409 })
    const other = await labService.start(a, skill)
    await expect(assessmentService.submit(b, other.attemptId, {})).rejects.toMatchObject({ status: 404 })
  })

  it('prefers questions the student has not seen in their last attempt', async () => {
    const first = await labService.start(b, skill)
    const second = await labService.start(b, skill)
    const overlap = second.questions.filter((q) => first.questions.some((f) => f.id === q.id))
    expect(overlap).toHaveLength(0) // 7 per level, 2–3 used each time, so a fresh set exists
  })

  it('records finished sets in the student’s history, not another’s', async () => {
    const mine = await labService.history(a, skill)
    expect(mine.length).toBeGreaterThanOrEqual(4)
    expect(mine[0]).toMatchObject({ level: expect.any(String) })
    expect(await labService.history(b, skill)).toHaveLength(0)
  })
})

import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import type { Answer } from '@/domain/grading'
import { assessmentService } from '@/services/assessment.service'
import { authService } from '@/services/auth.service'
import { drillService } from '@/services/drill.service'
import { getCurriculumForUser } from '@/services/curriculum.service'

const A = { email: 'it-drill-a@example.com', password: 'correct-horse-1', displayName: 'Drill A' }
const B = { email: 'it-drill-b@example.com', password: 'another-pass-22', displayName: 'Drill B' }
const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'it-drill-' } } })
let a = ''
let b = ''
// A B1 grammar topic: locked for a brand-new student in the course.
const LOCKED_TOPIC = 'b1-subjunctive-form'

beforeAll(async () => {
  await clean()
  a = (await authService.register(A)).userId
  b = (await authService.register(B)).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

async function answers(ids: string[], right: boolean): Promise<Record<string, Answer>> {
  const rows = await db.question.findMany({ where: { id: { in: ids } }, include: { options: true } })
  const out: Record<string, Answer> = {}
  for (const q of rows) {
    if (q.type === 'MCQ') out[q.id] = { optionId: q.options.find((o) => o.isCorrect === right)!.id }
    else out[q.id] = { text: right ? q.acceptedAnswers[0] : 'zzz' }
  }
  return out
}

describe('grammar drills', () => {
  it('works for a topic the course has not reached, using only that topic’s own questions', async () => {
    const lesson = await db.lesson.findUniqueOrThrow({ where: { slug: LOCKED_TOPIC } })
    const view = (await getCurriculumForUser(a)).stages.flatMap((s) => s.modules.flatMap((m) => m.lessons)).find((l) => l.slug === LOCKED_TOPIC)
    expect(view?.state).toBe('LOCKED')

    const d = await drillService.start(a, LOCKED_TOPIC)
    expect(d.questions).toHaveLength(8)
    const rows = await db.question.findMany({ where: { id: { in: d.questions.map((q) => q.id) } } })
    expect(rows.every((r) => r.lessonId === lesson.id && r.purpose === 'PRACTICE')).toBe(true)
    expect(JSON.stringify(d)).not.toContain('isCorrect')
    expect(await db.assessmentAttempt.findUniqueOrThrow({ where: { id: d.attemptId } })).toMatchObject({ kind: 'DRILL', skill: `drill:${LOCKED_TOPIC}`, userId: a })
  })

  it('grades on the server and never changes course progress', async () => {
    const before = await db.lessonProgress.count({ where: { userId: a } })
    const good = await drillService.start(a, LOCKED_TOPIC)
    const r = await assessmentService.submit(a, good.attemptId, await answers(good.questions.map((q) => q.id), true))
    expect(r).toMatchObject({ kind: 'DRILL', scorePercent: 100, correct: 8, total: 8 })

    const bad = await drillService.start(a, LOCKED_TOPIC)
    expect(await assessmentService.submit(a, bad.attemptId, await answers(bad.questions.map((q) => q.id), false))).toMatchObject({ scorePercent: 0 })

    expect(await db.lessonProgress.count({ where: { userId: a } })).toBe(before)
    const view = (await getCurriculumForUser(a)).stages.flatMap((s) => s.modules.flatMap((m) => m.lessons)).find((l) => l.slug === LOCKED_TOPIC)
    expect(view?.state).toBe('LOCKED') // practising did not unlock anything
    expect(await db.studySession.count({ where: { userId: a, skill: 'grammar' } })).toBeGreaterThanOrEqual(2)
  })

  it('only drills grammar topics', async () => {
    await expect(drillService.start(a, 'a11-alphabet')).rejects.toMatchObject({ status: 404 }) // a vocabulary lesson
    await expect(drillService.start(a, 'no-such-topic')).rejects.toMatchObject({ status: 404 })
  })

  it('takes one submission per attempt and keeps attempts private', async () => {
    const d = await drillService.start(a, LOCKED_TOPIC)
    await assessmentService.submit(a, d.attemptId, {})
    await expect(assessmentService.submit(a, d.attemptId, {})).rejects.toMatchObject({ status: 409 })
    const other = await drillService.start(a, LOCKED_TOPIC)
    await expect(assessmentService.submit(b, other.attemptId, {})).rejects.toMatchObject({ status: 404 })
  })

  it('offers different questions on the next round when the pool allows', async () => {
    const first = await drillService.start(b, LOCKED_TOPIC)
    const second = await drillService.start(b, LOCKED_TOPIC)
    const pool = await db.question.count({ where: { lesson: { slug: LOCKED_TOPIC }, purpose: 'PRACTICE' } })
    const overlap = second.questions.filter((q) => first.questions.some((f) => f.id === q.id)).length
    expect(overlap).toBeLessThanOrEqual(Math.max(0, 16 - pool))
  })
})

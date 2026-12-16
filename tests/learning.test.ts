import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { db } from '@/lib/db'
import { authService } from '@/services/auth.service'
import { practiceService } from '@/services/practice.service'
import { assessmentService } from '@/services/assessment.service'
import { getCurriculumForUser } from '@/services/curriculum.service'
import { getLessonForUser } from '@/services/lesson.service'
import type { PublicQuestion } from '@/services/attempt-grading'
import { gradeQuestion, type Answer } from '@/domain/grading'
import { validateContent } from '../content/validate'
import { CURRICULUM } from '../content/curriculum'
import { LESSON_CONTENT } from '../content'

/** How many lessons with a given slug prefix are authored in the content files (so the tests never go stale). */
const authored = (prefix: string) =>
  CURRICULUM.flatMap((s) => s.modules.flatMap((m) => m.lessons)).filter((l) => l.slug.startsWith(prefix) && LESSON_CONTENT[l.slug]).length

type StageResult = Extract<Awaited<ReturnType<typeof assessmentService.submit>>, { kind: 'STAGE' }>

const clean = () => db.user.deleteMany({ where: { email: { startsWith: 'lt-' } } })
let uid = ''
let other = ''

/** Builds the answers a perfect student would give, reading the truth straight from the database. */
async function perfectAnswers(questions: PublicQuestion[]): Promise<Record<string, Answer>> {
  const rows = await db.question.findMany({ where: { id: { in: questions.map((q) => q.id) } }, include: { options: true } })
  const out: Record<string, Answer> = {}
  for (const r of rows) {
    out[r.id] = r.type === 'MCQ' ? { optionId: r.options.find((o) => o.isCorrect)!.id } : { text: r.acceptedAnswers[0] }
  }
  return out
}

async function passLesson(userId: string, slug: string) {
  const started = await practiceService.start(userId, slug)
  return practiceService.submit(userId, started.attemptId, await perfectAnswers(started.questions))
}

beforeAll(async () => {
  await clean()
  uid = (await authService.register({ email: 'lt-a@example.com', password: 'correct-horse-1', displayName: 'A' })).userId
  other = (await authService.register({ email: 'lt-b@example.com', password: 'correct-horse-2', displayName: 'B' })).userId
})
afterAll(async () => {
  await clean()
  await db.$disconnect()
})

describe('seeded content', () => {
  it('has teaching content and a sufficient question pool for every A1.1 lesson', async () => {
    const lessons = await db.lesson.findMany({ where: { slug: { startsWith: 'a11-' } }, include: { content: true, _count: { select: { questions: true } } } })
    expect(lessons).toHaveLength(18)
    for (const l of lessons) {
      expect(l.content, l.slug).not.toBeNull()
      if (l.kind !== 'REVIEW') expect(l._count.questions, l.slug).toBeGreaterThanOrEqual(10)
    }
  })

  it('passes the authoring validator with no problems', () => {
    expect(validateContent()).toEqual([])
  })

  it('has content for every A1.2 lesson too', async () => {
    const n = await db.lessonContent.count({ where: { lesson: { slug: { startsWith: 'a12-' } } } })
    expect(n).toBe(authored('a12-'))
  })

  it('has content for every A2.1 lesson and reading questions carry their passage', async () => {
    expect(await db.lessonContent.count({ where: { lesson: { slug: { startsWith: 'a21-' } } } })).toBe(authored('a21-'))
    const reading = await db.lesson.findMany({ where: { slug: { in: ['a21-tourist-info', 'a21-health-reading', 'a21-rental-ads'] } }, include: { questions: true } })
    for (const l of reading) {
      const withContext = l.questions.filter((q) => q.context && q.context.length > 20)
      expect(withContext.length, l.slug).toBeGreaterThanOrEqual(8)
    }
  })

  it('has content for every A2.2 lesson', async () => {
    expect(await db.lessonContent.count({ where: { lesson: { slug: { startsWith: 'a22-' } } } })).toBe(authored('a22-'))
    const reading = await db.lesson.findMany({ where: { slug: { in: ['a22-anecdote-reading', 'a22-job-ad-reading'] } }, include: { questions: true } })
    for (const l of reading) expect(l.questions.filter((q) => q.context).length, l.slug).toBeGreaterThanOrEqual(8)
  })

  it('has content for every B1 lesson and its reading items carry passages', async () => {
    expect(await db.lessonContent.count({ where: { lesson: { slug: { startsWith: 'b1-' } } } })).toBe(authored('b1-'))
    const reading = await db.lesson.findMany({ where: { slug: { in: ['b1-news-story-reading', 'b1-article-reading', 'b1-workplace-reading'] } }, include: { questions: true } })
    for (const l of reading) expect(l.questions.filter((q) => q.context).length, l.slug).toBeGreaterThanOrEqual(8)
  })

  it('every question is answerable: what a perfect student’s browser sends is graded correct', async () => {
    const qs = await db.question.findMany({ include: { options: true } })
    expect(qs.length).toBeGreaterThan(500)
    const wrong: string[] = []
    for (const q of qs) {
      const gradable = { id: q.id, type: q.type, acceptedAnswers: q.acceptedAnswers, explanation: q.explanation, options: q.options.map((o) => ({ id: o.id, isCorrect: o.isCorrect, feedback: o.feedback })) }
      const answer: Answer = q.type === 'MCQ' ? { optionId: q.options.find((o) => o.isCorrect)?.id } : q.type === 'ORDER' ? { text: q.tokens.join(' ') } : { text: q.acceptedAnswers[0] }
      if (!gradeQuestion(gradable, answer).correct) wrong.push(q.key)
    }
    expect(wrong).toEqual([])
  })

  it('every MCQ has exactly one correct option', async () => {
    const qs = await db.question.findMany({ where: { type: 'MCQ' }, include: { options: true } })
    for (const q of qs) expect(q.options.filter((o) => o.isCorrect), q.key).toHaveLength(1)
  })
})

describe('lesson access and anti-cheat', () => {
  it('refuses to start or show a locked lesson', async () => {
    await expect(practiceService.start(uid, 'a11-accents')).rejects.toMatchObject({ status: 403 })
    await expect(getLessonForUser(uid, 'a11-accents')).rejects.toMatchObject({ status: 403 })
  })

  it('serves lesson content for the unlocked lesson and 404s unknown ones', async () => {
    const l = await getLessonForUser(uid, 'a11-alphabet')
    expect(l.blocks.length).toBeGreaterThan(2)
    await expect(getLessonForUser(uid, 'does-not-exist')).rejects.toMatchObject({ status: 404 })
  })

  it('never sends answers, explanations or correctness flags to the browser before submission', async () => {
    const { questions } = await practiceService.start(uid, 'a11-alphabet')
    const json = JSON.stringify(questions)
    expect(json).not.toMatch(/isCorrect|acceptedAnswers|explanation|feedback/)
    expect(questions.length).toBe(8)
  })

  it('scores a blank submission as 0 and does not unlock anything', async () => {
    const { attemptId } = await practiceService.start(uid, 'a11-alphabet')
    const r = await practiceService.submit(uid, attemptId, {})
    expect(r).toMatchObject({ scorePercent: 0, passed: false })
    expect((await getCurriculumForUser(uid)).next?.href).toBe('/learn/a11-alphabet')
  })

  it('ignores a forged score and unknown question ids in the payload', async () => {
    const { attemptId } = await practiceService.start(uid, 'a11-alphabet')
    const forged = { scorePercent: { optionId: 'x' }, 'not-a-question': { text: 'x' } } as unknown as Record<string, Answer>
    const r = await practiceService.submit(uid, attemptId, forged)
    expect(r.scorePercent).toBe(0)
  })

  it('does not let one student submit or read another student’s attempt', async () => {
    const { attemptId } = await practiceService.start(uid, 'a11-alphabet')
    await expect(practiceService.submit(other, attemptId, {})).rejects.toMatchObject({ status: 404 })
    // the owner can still submit it afterwards
    await expect(practiceService.submit(uid, attemptId, {})).resolves.toBeTruthy()
  })

  it('rejects a second submission of the same attempt', async () => {
    const { attemptId, questions } = await practiceService.start(uid, 'a11-alphabet')
    const answers = await perfectAnswers(questions)
    await practiceService.submit(uid, attemptId, answers)
    await expect(practiceService.submit(uid, attemptId, answers)).rejects.toMatchObject({ status: 409 })
  })
})

describe('progression', () => {
  it('records the pass, unlocks the next lesson and logs server-measured study time', async () => {
    const p = await db.lessonProgress.findFirst({ where: { userId: uid, lesson: { slug: 'a11-alphabet' } } })
    expect(p).toMatchObject({ status: 'COMPLETED', bestScore: 100 })
    expect(p!.attempts).toBe(4) // blank, forged, other-student probe, perfect
    const lesson = await getLessonForUser(uid, 'a11-accents')
    expect(lesson.state).toBe('AVAILABLE')
    const sessions = await db.studySession.findMany({ where: { userId: uid } })
    expect(sessions.length).toBeGreaterThan(0)
    expect(sessions.every((s) => s.seconds >= 0 && s.seconds <= 1800)).toBe(true)
  })

  it('a worse later attempt never lowers the best score or un-completes a lesson', async () => {
    const { attemptId } = await practiceService.start(uid, 'a11-alphabet')
    await practiceService.submit(uid, attemptId, {})
    const p = await db.lessonProgress.findFirstOrThrow({ where: { userId: uid, lesson: { slug: 'a11-alphabet' } } })
    expect(p.status).toBe('COMPLETED')
    expect(p.bestScore).toBe(100)
  })

  it('prefers questions not seen in recent attempts', async () => {
    const a = await practiceService.start(other, 'a11-alphabet')
    await practiceService.submit(other, a.attemptId, {})
    const b = await practiceService.start(other, 'a11-alphabet')
    const aIds = new Set(a.questions.map((q) => q.id))
    const fresh = b.questions.filter((q) => !aIds.has(q.id))
    expect(fresh.length).toBeGreaterThanOrEqual(2) // pool of 10 → at least the 2 unseen are included
  })

  it('locks a module assessment until every lesson in the module is passed, then gates the next module', async () => {
    await expect(assessmentService.startModule(uid, (await db.module.findUniqueOrThrow({ where: { slug: 'a11-sounds' } })).id))
      .rejects.toMatchObject({ status: 403 })

    for (const slug of ['a11-accents', 'a11-vowels', 'a11-silent']) await passLesson(uid, slug)

    // module 2 is still closed until the module 1 assessment is passed
    await expect(practiceService.start(uid, 'a11-greet')).rejects.toMatchObject({ status: 403 })
    const cur = await getCurriculumForUser(uid)
    expect(cur.next?.kind).toBe('assessment')

    const mod = await db.module.findUniqueOrThrow({ where: { slug: 'a11-sounds' } })
    const started = await assessmentService.startModule(uid, mod.id)
    expect(started.questions).toHaveLength(10)
    const result = await assessmentService.submit(uid, started.attemptId, await perfectAnswers(started.questions))
    expect(result).toMatchObject({ kind: 'MODULE', passed: true, scorePercent: 100 })

    expect((await getLessonForUser(uid, 'a11-greet')).state).toBe('AVAILABLE')
  })

  it('does not unlock the next module after a failed assessment', async () => {
    const mod = await db.module.findUniqueOrThrow({ where: { slug: 'a11-greetings' } })
    for (const slug of ['a11-greet', 'a11-pronouns', 'a11-etre', 'a11-nationalities', 'a11-introduce']) await passLesson(uid, slug)
    const started = await assessmentService.startModule(uid, mod.id)
    const r = await assessmentService.submit(uid, started.attemptId, {})
    expect(r).toMatchObject({ passed: false, scorePercent: 0 })
    await expect(practiceService.start(uid, 'a11-numbers-0-20')).rejects.toMatchObject({ status: 403 })
  })
})

describe('placement test', () => {
  it('estimates a high level but never sends a student past stages that have lessons', async () => {
    const started = await assessmentService.startPlacement(other)
    expect(started.questions).toHaveLength(24)
    const r = await assessmentService.submit(other, started.attemptId, await perfectAnswers(started.questions))
    expect(r).toMatchObject({ kind: 'PLACEMENT', estimatedStageCode: 'B2', appliedStageCode: 'B1', capped: true })
    const profile = await db.userProfile.findUniqueOrThrow({ where: { userId: other } })
    expect(profile.estimatedStage).toBe(6)
    expect(profile.placedAt).not.toBeNull()
    expect(profile.currentStage).toBe(5) // highest stage that has lessons (B1)
  })

  it('a weak placement does not lower an existing stage', async () => {
    await db.userProfile.update({ where: { userId: other }, data: { currentStage: 2 } })
    const started = await assessmentService.startPlacement(other)
    await assessmentService.submit(other, started.attemptId, {})
    expect((await db.userProfile.findUniqueOrThrow({ where: { userId: other } })).currentStage).toBe(2)
  })
})

describe('cumulative review', () => {
  it('the stage review draws from many lessons of the stage', async () => {
    await db.userProfile.update({ where: { userId: other }, data: { currentStage: 1 } })
    // give the student access by making all earlier items passed
    const lessons = await db.lesson.findMany({ where: { module: { stage: { order: 1 } } } })
    for (const l of lessons) {
      await db.lessonProgress.upsert({
        where: { userId_lessonId: { userId: other, lessonId: l.id } },
        create: { userId: other, lessonId: l.id, status: 'COMPLETED', bestScore: 100 },
        update: { status: 'COMPLETED', bestScore: 100 },
      })
    }
    const mods = await db.module.findMany({ where: { stage: { order: 1 } } })
    for (const m of mods) {
      await db.assessmentAttempt.create({ data: { userId: other, kind: 'MODULE', moduleId: m.id, questionIds: [], submittedAt: new Date(), scorePercent: 100, passed: true } })
    }
    const started = await practiceService.start(other, 'a11-review')
    expect(started.questions).toHaveLength(12)
    const rows = await db.question.findMany({ where: { id: { in: started.questions.map((q) => q.id) } }, select: { lessonId: true } })
    expect(new Set(rows.map((r) => r.lessonId)).size).toBeGreaterThan(3)
  })
})

describe('Stage A1.2 flow', () => {
  it('a student who starts at A1.2 can complete a module, pass its assessment and unlock the next module', async () => {
    const id = (await authService.register({ email: 'lt-c@example.com', password: 'correct-horse-3', displayName: 'C' })).userId
    await db.userProfile.update({ where: { userId: id }, data: { currentStage: 2 } })

    // A1.1 is treated as passed, so the curriculum leads straight into A1.2
    expect((await getCurriculumForUser(id)).next?.href).toBe('/learn/a12-food-vocab')
    await expect(practiceService.start(id, 'a12-aller')).rejects.toMatchObject({ status: 403 })

    for (const slug of ['a12-food-vocab', 'a12-partitive', 'a12-vouloir-prendre', 'a12-order']) {
      expect((await passLesson(id, slug)).passed, slug).toBe(true)
    }
    const food = await db.module.findUniqueOrThrow({ where: { slug: 'a12-food' } })
    const started = await assessmentService.startModule(id, food.id)
    const result = await assessmentService.submit(id, started.attemptId, await perfectAnswers(started.questions))
    expect(result).toMatchObject({ kind: 'MODULE', passed: true })
    expect((await getCurriculumForUser(id)).next?.href).toBe('/learn/a12-prices')
  })
})

describe('Stage exam', () => {
  /** Marks every lesson and module assessment of a stage as passed, directly in the database. */
  async function passStageModules(userId: string, stageOrder: number) {
    const lessons = await db.lesson.findMany({ where: { module: { stage: { order: stageOrder } } } })
    for (const l of lessons) {
      await db.lessonProgress.upsert({
        where: { userId_lessonId: { userId, lessonId: l.id } },
        create: { userId, lessonId: l.id, status: 'COMPLETED', bestScore: 100 },
        update: { status: 'COMPLETED', bestScore: 100 },
      })
    }
    const mods = await db.module.findMany({ where: { stage: { order: stageOrder } } })
    for (const m of mods) {
      await db.assessmentAttempt.create({ data: { userId, kind: 'MODULE', moduleId: m.id, questionIds: [], submittedAt: new Date(), scorePercent: 100, passed: true } })
    }
  }

  it('is locked until every module assessment of the stage is passed, and the next stage is locked behind it', async () => {
    const id = (await authService.register({ email: 'lt-d@example.com', password: 'correct-horse-4', displayName: 'D' })).userId
    await expect(assessmentService.startStage(id, 'A1.1')).rejects.toMatchObject({ status: 403 })

    await passStageModules(id, 1)
    const cur = await getCurriculumForUser(id)
    expect(cur.next).toMatchObject({ kind: 'exam', href: '/exam/A1.1' })
    // A1.2 is still closed even though A1.1's lessons are all passed
    await expect(practiceService.start(id, 'a12-food-vocab')).rejects.toMatchObject({ status: 403 })
  })

  it('draws an even, balanced exam from every module and shows no answers', async () => {
    const id = (await db.user.findUniqueOrThrow({ where: { email: 'lt-d@example.com' } })).id
    const started = await assessmentService.startStage(id, 'A1.1')
    expect(JSON.stringify(started.questions)).not.toMatch(/isCorrect|acceptedAnswers|explanation/)
    expect(started.questions.length).toBe(32) // 4 modules × 8
    const keys = await db.question.findMany({ where: { id: { in: started.questions.map((q) => q.id) } }, select: { moduleId: true, lesson: { select: { moduleId: true } } } })
    const perModule = new Map<string, number>()
    for (const k of keys) { const m = k.moduleId ?? k.lesson!.moduleId; perModule.set(m, (perModule.get(m) ?? 0) + 1) }
    expect([...perModule.values()]).toEqual([8, 8, 8, 8])
    await assessmentService.submit(id, started.attemptId, {}) // burn this attempt
  })

  it('a perfect exam passes and opens the next stage', async () => {
    const id = (await db.user.findUniqueOrThrow({ where: { email: 'lt-d@example.com' } })).id
    const started = await assessmentService.startStage(id, 'A1.1')
    const result = (await assessmentService.submit(id, started.attemptId, await perfectAnswers(started.questions))) as StageResult
    expect(result).toMatchObject({ kind: 'STAGE', passed: true, scorePercent: 100, failedBecause: null })
    expect(result.sections.every((s) => !s.weak)).toBe(true)
    expect((await practiceService.start(id, 'a12-food-vocab')).questions.length).toBe(8) // A1.2 now open
  })

  it('a blank exam fails, flags every module and does not open the next stage', async () => {
    const id = (await authService.register({ email: 'lt-e@example.com', password: 'correct-horse-5', displayName: 'E' })).userId
    await passStageModules(id, 1)
    const started = await assessmentService.startStage(id, 'A1.1')
    const result = (await assessmentService.submit(id, started.attemptId, {})) as StageResult
    expect(result).toMatchObject({ passed: false, scorePercent: 0, failedBecause: 'score' })
    expect(result.sections.every((s) => s.weak)).toBe(true)
    await expect(practiceService.start(id, 'a12-food-vocab')).rejects.toMatchObject({ status: 403 })
  })

  it('fails on a weak module even with a high overall score', async () => {
    const id = (await db.user.findUniqueOrThrow({ where: { email: 'lt-e@example.com' } })).id
    const started = await assessmentService.startStage(id, 'A1.1')
    const perfect = await perfectAnswers(started.questions)
    // Deliberately blank every answer belonging to ONE module (8 of 32 questions → 75% overall, that module at 0%).
    const rows = await db.question.findMany({ where: { id: { in: started.questions.map((q) => q.id) } }, select: { id: true, moduleId: true, lesson: { select: { moduleId: true } } } })
    const target = rows[0].moduleId ?? rows[0].lesson!.moduleId
    for (const r of rows) if ((r.moduleId ?? r.lesson!.moduleId) === target) delete perfect[r.id]
    // lower the student's threshold so the overall score (75%) would clear it
    await db.userSettings.update({ where: { userId: id }, data: { masteryThreshold: 70 } })
    const result = (await assessmentService.submit(id, started.attemptId, perfect)) as StageResult
    expect(result.scorePercent).toBe(75)
    expect(result).toMatchObject({ passed: false, failedBecause: 'weak-section' })
    expect(result.sections.filter((s) => s.weak)).toHaveLength(1)
    await expect(practiceService.start(id, 'a12-food-vocab')).rejects.toMatchObject({ status: 403 })
  })

  it('does not let another student submit an exam attempt', async () => {
    const e = (await db.user.findUniqueOrThrow({ where: { email: 'lt-e@example.com' } })).id
    const started = await assessmentService.startStage(e, 'A1.1')
    await expect(assessmentService.submit(other, started.attemptId, {})).rejects.toMatchObject({ status: 404 })
  })
})

describe('Stage exam availability', () => {
  it('exists for every fully authored stage and not for outlines', async () => {
    const id = (await db.user.findUniqueOrThrow({ where: { email: 'lt-d@example.com' } })).id
    const { stages } = await getCurriculumForUser(id)
    const by = Object.fromEntries(stages.map((s) => [s.code, s.exam]))
    expect(by['A1.1']).not.toBeNull()
    expect(by['A1.2']).not.toBeNull()
    expect(by['A2.1']).not.toBeNull()
    expect(by['A2.2']).not.toBeNull()
    expect(by['B1']).not.toBeNull()
    expect(by['B2']).toBeNull() // outline only: no exam until its modules are authored
  })

  it('A2.1 stays closed until the A1.2 stage exam is passed', async () => {
    const id = (await authService.register({ email: 'lt-f@example.com', password: 'correct-horse-6', displayName: 'F' })).userId
    await db.userProfile.update({ where: { userId: id }, data: { currentStage: 2 } }) // starts at A1.2
    await expect(practiceService.start(id, 'a21-pc-avoir')).rejects.toMatchObject({ status: 403 })
  })
})

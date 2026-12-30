import { db } from '@/lib/db'
import { HttpError } from '@/lib/http'
import type { Prisma } from '@/generated/prisma/client'
import type { StoredProgress } from '@/domain/progress'

export interface FinishPractice {
  attemptId: string
  userId: string
  lessonId: string
  scorePercent: number
  passed: boolean
  results: Prisma.InputJsonValue
  seconds: number
  skill: string
  computeProgress: (existing: StoredProgress | null) => StoredProgress
}

export interface FinishAssessment {
  attemptId: string
  userId: string
  scorePercent: number
  passed: boolean
  results: Prisma.InputJsonValue
  seconds: number
  estimatedStage?: number
  /** Present only for placement attempts. */
  placement?: { appliedStage: number }
  /** Lab attempts: the skill practised (listening | reading), recorded as study time. */
  skill?: string
  /** Overrides the XP for finishing (a mock exam is worth more than a quiz). */
  xp?: number
}

export const attemptRepo = {
  // ───── lesson practice ─────
  createPractice(userId: string, lessonId: string, questionIds: string[]) {
    return db.exerciseAttempt.create({ data: { userId, lessonId, questionIds } })
  },

  /** Ownership is part of the query: another student's attempt id simply does not exist for you. */
  findPractice(id: string, userId: string) {
    return db.exerciseAttempt.findFirst({ where: { id, userId }, include: { lesson: true } })
  },

  async recentPracticeQuestionIds(userId: string, lessonId: string): Promise<Set<string>> {
    const rows = await db.exerciseAttempt.findMany({
      where: { userId, lessonId },
      orderBy: { startedAt: 'desc' },
      take: 3,
      select: { questionIds: true },
    })
    return new Set(rows.flatMap((r) => r.questionIds))
  },

  /** One transaction: claim the attempt (only once), update progress, record study time. */
  finishPractice(f: FinishPractice) {
    return db.$transaction(async (tx) => {
      const claimed = await tx.exerciseAttempt.updateMany({
        where: { id: f.attemptId, userId: f.userId, submittedAt: null },
        data: { submittedAt: new Date(), scorePercent: f.scorePercent, passed: f.passed, results: f.results },
      })
      if (claimed.count !== 1) throw new HttpError(409, 'This attempt was already submitted')

      const key = { userId_lessonId: { userId: f.userId, lessonId: f.lessonId } }
      const next = f.computeProgress(await tx.lessonProgress.findUnique({ where: key }))
      await tx.lessonProgress.upsert({
        where: key,
        create: { userId: f.userId, lessonId: f.lessonId, ...next },
        update: next,
      })
      await tx.studySession.create({
        data: { userId: f.userId, seconds: f.seconds, skill: f.skill, endedAt: new Date() },
      })
      // Finishing a lesson is worth more when you pass it.
      await tx.xpEvent.create({ data: { userId: f.userId, source: 'lesson', amount: f.passed ? 50 : 15 } })
    })
  },

  // ───── assessments and placement ─────
  createAssessment(userId: string, kind: 'MODULE' | 'PLACEMENT' | 'STAGE' | 'LAB' | 'DRILL' | 'MOCK', scope: { moduleId?: string; stageId?: string; skill?: string }, questionIds: string[]) {
    return db.assessmentAttempt.create({ data: { userId, kind, moduleId: scope.moduleId ?? null, stageId: scope.stageId ?? null, skill: scope.skill ?? null, questionIds } })
  },

  findAssessment(id: string, userId: string) {
    return db.assessmentAttempt.findFirst({ where: { id, userId } })
  },

  finishAssessment(f: FinishAssessment) {
    return db.$transaction(async (tx) => {
      const claimed = await tx.assessmentAttempt.updateMany({
        where: { id: f.attemptId, userId: f.userId, submittedAt: null },
        data: {
          submittedAt: new Date(),
          scorePercent: f.scorePercent,
          passed: f.passed,
          results: f.results,
          estimatedStage: f.estimatedStage,
        },
      })
      if (claimed.count !== 1) throw new HttpError(409, 'This attempt was already submitted')
      if (f.placement) {
        const profile = await tx.userProfile.findUniqueOrThrow({ where: { userId: f.userId } })
        await tx.userProfile.update({
          where: { userId: f.userId },
          data: {
            estimatedStage: f.estimatedStage,
            placedAt: new Date(),
            currentStage: Math.max(profile.currentStage, f.placement.appliedStage), // never lowers existing progress
          },
        })
      }
      await tx.studySession.create({
        data: { userId: f.userId, seconds: f.seconds, skill: f.skill ?? 'assessment', endedAt: new Date() },
      })
      await tx.xpEvent.create({ data: { userId: f.userId, source: 'assessment', amount: f.xp ?? (f.placement ? 40 : f.passed ? 60 : 15) } })
    })
  },

  /** Best score per module assessment; a module counts as mastered when this meets the student's threshold. */
  async bestAssessmentScores(userId: string): Promise<Map<string, number>> {
    const rows = await db.assessmentAttempt.groupBy({
      by: ['moduleId'],
      where: { userId, kind: 'MODULE', submittedAt: { not: null } },
      _max: { scorePercent: true },
    })
    return new Map(rows.filter((r) => r.moduleId).map((r) => [r.moduleId as string, r._max.scorePercent ?? 0]))
  },

  /** Best score among PASSED stage-exam attempts only (a high score that failed a section floor does not count). */
  async bestPassedStageScores(userId: string): Promise<Map<string, number>> {
    const rows = await db.assessmentAttempt.groupBy({
      by: ['stageId'],
      where: { userId, kind: 'STAGE', passed: true, submittedAt: { not: null } },
      _max: { scorePercent: true },
    })
    return new Map(rows.filter((r) => r.stageId).map((r) => [r.stageId as string, r._max.scorePercent ?? 0]))
  },

  async recentLabQuestionIds(userId: string, skill: string): Promise<Set<string>> {
    const rows = await db.assessmentAttempt.findMany({ where: { userId, kind: { in: ['LAB', 'MOCK'] }, skill }, orderBy: { startedAt: 'desc' }, take: 3, select: { questionIds: true } })
    return new Set(rows.flatMap((r) => r.questionIds))
  },

  async recentDrillQuestionIds(userId: string, skill: string): Promise<Set<string>> {
    const rows = await db.assessmentAttempt.findMany({ where: { userId, kind: 'DRILL', skill }, orderBy: { startedAt: 'desc' }, take: 2, select: { questionIds: true } })
    return new Set(rows.flatMap((r) => r.questionIds))
  },

  /** A student's finished lab (or mock exam) attempts, newest first. */
  labHistory(userId: string, skill: string, take: number, kind: 'LAB' | 'MOCK' = 'LAB') {
    return db.assessmentAttempt.findMany({
      where: { userId, kind, skill, submittedAt: { not: null } },
      orderBy: { submittedAt: 'desc' },
      take,
      select: { submittedAt: true, scorePercent: true, results: true },
    })
  },

  async recentStageQuestionIds(userId: string, stageId: string): Promise<Set<string>> {
    const rows = await db.assessmentAttempt.findMany({ where: { userId, kind: 'STAGE', stageId }, orderBy: { startedAt: 'desc' }, take: 2, select: { questionIds: true } })
    return new Set(rows.flatMap((r) => r.questionIds))
  },

  async recentAssessmentQuestionIds(userId: string, moduleId: string): Promise<Set<string>> {
    const rows = await db.assessmentAttempt.findMany({
      where: { userId, moduleId },
      orderBy: { startedAt: 'desc' },
      take: 2,
      select: { questionIds: true },
    })
    return new Set(rows.flatMap((r) => r.questionIds))
  },
}

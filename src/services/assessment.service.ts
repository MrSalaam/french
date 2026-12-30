import { HttpError } from '@/lib/http'
import { db } from '@/lib/db'
import { pickQuestions, type Answer } from '@/domain/grading'
import { emptyLabTally, estimateLabLevel, isLabLevel } from '@/domain/lab'
import { emptyTally, estimateStage, type PlacementLevel } from '@/domain/placement'
import { cappedSeconds } from '@/domain/progress'
import { evaluateStageExam, questionsPerModule, type Section } from '@/domain/stage-exam'
import { attemptRepo } from '@/repositories/attempt.repo'
import { lessonRepo } from '@/repositories/lesson.repo'
import { questionRepo } from '@/repositories/question.repo'
import { getCurriculumForUser } from './curriculum.service'
import { gradeStored, toPublicQuestion } from './attempt-grading'

const STAGE_CODES = ['A1.1', 'A1.2', 'A2.1', 'A2.2', 'B1', 'B2']

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export const assessmentService = {
  async startModule(userId: string, moduleId: string) {
    const mod = await lessonRepo.moduleById(moduleId)
    if (!mod?.assessment) throw new HttpError(404, 'Assessment not found')

    const curriculum = await getCurriculumForUser(userId)
    const view = curriculum.stages.flatMap((s) => s.modules).find((m) => m.id === moduleId)?.assessment
    if (!view || view.state === 'LOCKED') throw new HttpError(403, 'Pass every lesson in this module to unlock its assessment')

    const pool = await questionRepo.forModuleAssessment(moduleId)
    if (pool.length === 0) throw new HttpError(409, 'This assessment has no questions yet')
    const seen = await attemptRepo.recentAssessmentQuestionIds(userId, moduleId)
    const picked = pickQuestions(pool, mod.assessment.questionCount, seen)
    const attempt = await attemptRepo.createAssessment(userId, 'MODULE', { moduleId }, picked.map((q) => q.id))
    return { attemptId: attempt.id, questions: picked.map(toPublicQuestion), passPercent: curriculum.masteryThreshold }
  },

  /** A mixed exam drawn evenly from every module of the stage, preferring questions the student has not seen. */
  async startStage(userId: string, stageCode: string) {
    const stage = await lessonRepo.stageByCode(stageCode)
    if (!stage) throw new HttpError(404, 'Stage not found')

    const curriculum = await getCurriculumForUser(userId)
    const view = curriculum.stages.find((s) => s.code === stageCode)?.exam
    if (!view || view.state === 'LOCKED') throw new HttpError(403, 'Pass every module assessment in this stage to unlock the stage exam')

    const pool = await questionRepo.forStageExam(stage.id)
    const perModule = questionsPerModule(stage.modules.length)
    const seen = await attemptRepo.recentStageQuestionIds(userId, stage.id)
    const picked = stage.modules.flatMap((m) => {
      const own = pool.filter((q) => (q.moduleId ?? q.lesson?.moduleId) === m.id)
      return pickQuestions(own, perModule, seen)
    })
    if (picked.length === 0) throw new HttpError(409, 'This exam has no questions yet')
    const ordered = shuffled(picked)
    const attempt = await attemptRepo.createAssessment(userId, 'STAGE', { stageId: stage.id }, ordered.map((q) => q.id))
    return { attemptId: attempt.id, questions: ordered.map(toPublicQuestion), passPercent: curriculum.masteryThreshold }
  },

  async startPlacement(userId: string) {
    const pool = await questionRepo.placement()
    if (pool.length === 0) throw new HttpError(409, 'The placement test is not available yet')
    const attempt = await attemptRepo.createAssessment(userId, 'PLACEMENT', {}, pool.map((q) => q.id))
    return { attemptId: attempt.id, questions: pool.map(toPublicQuestion), passPercent: null }
  },

  async submit(userId: string, attemptId: string, answers: Record<string, Answer>) {
    const attempt = await attemptRepo.findAssessment(attemptId, userId)
    if (!attempt) throw new HttpError(404, 'Attempt not found')
    if (attempt.submittedAt) throw new HttpError(409, 'This attempt was already submitted')

    const graded = await gradeStored(attempt.questionIds, answers)
    const seconds = cappedSeconds(attempt.startedAt, new Date())

    if (attempt.kind === 'PLACEMENT') {
      const tally = emptyTally()
      graded.questions.forEach((q, i) => {
        const level = q.level as PlacementLevel | null
        if (!level || !tally[level]) return
        tally[level].total++
        if (graded.results[i].correct) tally[level].correct++
      })
      const { stage, passed } = estimateStage(tally)
      const appliedStage = Math.min(stage, await lessonRepo.highestStageWithLessons())
      await attemptRepo.finishAssessment({
        attemptId, userId, seconds,
        scorePercent: graded.scorePercent, passed: true,
        results: JSON.parse(JSON.stringify({ revealed: graded.revealed, tally })),
        estimatedStage: stage, placement: { appliedStage },
      })
      return {
        kind: 'PLACEMENT' as const, scorePercent: graded.scorePercent, results: graded.revealed, tally,
        estimatedStageCode: STAGE_CODES[stage - 1], appliedStageCode: STAGE_CODES[appliedStage - 1],
        capped: appliedStage < stage, passedBlocks: passed,
      }
    }

    if (attempt.kind === 'DRILL') {
      // Free practice: counts as study time, but never touches course progress or unlocks anything.
      await attemptRepo.finishAssessment({
        attemptId, userId, seconds, scorePercent: graded.scorePercent, passed: true, skill: 'grammar',
        results: JSON.parse(JSON.stringify(graded.revealed)),
      })
      return { kind: 'DRILL' as const, scorePercent: graded.scorePercent, correct: graded.correct, total: graded.total, results: graded.revealed }
    }

    if (attempt.kind === 'LAB' || attempt.kind === 'MOCK') {
      const tally = emptyLabTally()
      graded.questions.forEach((q, i) => {
        if (!isLabLevel(q.level)) return
        tally[q.level].total++
        if (graded.results[i].correct) tally[q.level].correct++
      })
      const estimatedLevel = estimateLabLevel(tally)
      await attemptRepo.finishAssessment({
        attemptId, userId, seconds, scorePercent: graded.scorePercent, passed: true, skill: attempt.skill ?? undefined, xp: attempt.kind === 'MOCK' ? 150 : undefined,
        results: JSON.parse(JSON.stringify({ revealed: graded.revealed, tally, estimatedLevel })),
      })
      return {
        kind: attempt.kind, skill: attempt.skill, scorePercent: graded.scorePercent, correct: graded.correct, total: graded.total,
        results: graded.revealed, tally, estimatedLevel,
      }
    }

    const threshold = (await getCurriculumForUser(userId)).masteryThreshold

    if (attempt.kind === 'STAGE') {
      const keys = await questionRepo.moduleKeys(attempt.questionIds)
      const bySection = new Map<string, Section>()
      graded.questions.forEach((q, i) => {
        const moduleId = keys.get(q.id) ?? 'unknown'
        const sec = bySection.get(moduleId) ?? { moduleId, correct: 0, total: 0 }
        sec.total++
        if (graded.results[i].correct) sec.correct++
        bySection.set(moduleId, sec)
      })
      const sections = [...bySection.values()]
      const verdict = evaluateStageExam(sections, threshold)
      const titles = new Map((await db.module.findMany({ where: { id: { in: sections.map((s) => s.moduleId) } }, select: { id: true, title: true } })).map((m) => [m.id, m.title]))
      const view = sections.map((s) => ({
        moduleId: s.moduleId, title: titles.get(s.moduleId) ?? 'Other', correct: s.correct, total: s.total, weak: verdict.weakModuleIds.includes(s.moduleId),
      }))
      await attemptRepo.finishAssessment({
        attemptId, userId, seconds, scorePercent: verdict.overallPercent, passed: verdict.passed,
        results: JSON.parse(JSON.stringify({ revealed: graded.revealed, sections: view })),
      })
      const next = (await getCurriculumForUser(userId)).next
      return {
        kind: 'STAGE' as const, scorePercent: verdict.overallPercent, correct: graded.correct, total: graded.total,
        passed: verdict.passed, passPercent: threshold, failedBecause: verdict.failedBecause, sections: view, results: graded.revealed, next,
      }
    }

    const passed = graded.scorePercent >= threshold
    await attemptRepo.finishAssessment({
      attemptId, userId, seconds, scorePercent: graded.scorePercent, passed,
      results: JSON.parse(JSON.stringify(graded.revealed)),
    })
    const next = (await getCurriculumForUser(userId)).next
    return {
      kind: 'MODULE' as const, scorePercent: graded.scorePercent, correct: graded.correct, total: graded.total,
      passed, passPercent: threshold, results: graded.revealed, next,
    }
  },
}

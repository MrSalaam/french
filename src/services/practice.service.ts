import { HttpError } from '@/lib/http'
import type { Answer } from '@/domain/grading'
import { pickQuestions } from '@/domain/grading'
import { cappedSeconds, nextProgress } from '@/domain/progress'
import { attemptRepo } from '@/repositories/attempt.repo'
import { lessonRepo } from '@/repositories/lesson.repo'
import { questionRepo } from '@/repositories/question.repo'
import { getCurriculumForUser } from './curriculum.service'
import { gradeStored, toPublicQuestion } from './attempt-grading'

const PRACTICE_SIZE = 8
const REVIEW_SIZE = 12

export const practiceService = {
  async start(userId: string, lessonSlug: string) {
    const lesson = await lessonRepo.bySlug(lessonSlug)
    if (!lesson) throw new HttpError(404, 'Lesson not found')

    const curriculum = await getCurriculumForUser(userId)
    const view = curriculum.stages.flatMap((s) => s.modules.flatMap((m) => m.lessons)).find((l) => l.id === lesson.id)
    if (!view || view.state === 'LOCKED') throw new HttpError(403, 'Complete the previous lesson to unlock this one')

    const isReview = lesson.kind === 'REVIEW'
    const pool = isReview
      ? await questionRepo.practiceForStage(lesson.module.stageId)
      : await questionRepo.practiceForLesson(lesson.id)
    if (pool.length === 0) throw new HttpError(409, 'Exercises for this lesson are not available yet')

    const seen = await attemptRepo.recentPracticeQuestionIds(userId, lesson.id)
    const picked = pickQuestions(pool, isReview ? REVIEW_SIZE : PRACTICE_SIZE, seen)
    const attempt = await attemptRepo.createPractice(userId, lesson.id, picked.map((q) => q.id))
    return { attemptId: attempt.id, questions: picked.map(toPublicQuestion), passPercent: curriculum.masteryThreshold }
  },

  async submit(userId: string, attemptId: string, answers: Record<string, Answer>) {
    const attempt = await attemptRepo.findPractice(attemptId, userId)
    if (!attempt) throw new HttpError(404, 'Attempt not found')
    if (attempt.submittedAt) throw new HttpError(409, 'This attempt was already submitted')

    const { scorePercent, correct, total, revealed } = await gradeStored(attempt.questionIds, answers)
    const threshold = (await getCurriculumForUser(userId)).masteryThreshold
    const passed = scorePercent >= threshold

    await attemptRepo.finishPractice({
      attemptId,
      userId,
      lessonId: attempt.lessonId,
      scorePercent,
      passed,
      results: JSON.parse(JSON.stringify(revealed)),
      seconds: cappedSeconds(attempt.startedAt, new Date()),
      skill: attempt.lesson.kind.toLowerCase(),
      computeProgress: (existing) => nextProgress(existing, scorePercent, passed),
    })

    const next = (await getCurriculumForUser(userId)).next
    return { scorePercent, correct, total, passed, passPercent: threshold, results: revealed, next }
  },
}

import { HttpError } from '@/lib/http'
import { pickQuestions } from '@/domain/grading'
import { attemptRepo } from '@/repositories/attempt.repo'
import { grammarRepo } from '@/repositories/grammar.repo'
import { questionRepo } from '@/repositories/question.repo'
import { toPublicQuestion } from './attempt-grading'

const DRILL_SIZE = 8

export const drillService = {
  /**
   * A short round of practice on one grammar topic, from that lesson's own question pool. It works for any topic,
   * whether or not the course has reached it, and it is kept apart from lesson progress.
   */
  async start(userId: string, lessonSlug: string) {
    const lesson = await grammarRepo.idBySlug(lessonSlug)
    if (!lesson) throw new HttpError(404, 'Grammar topic not found')
    const pool = await questionRepo.practiceForLesson(lesson.id)
    if (pool.length === 0) throw new HttpError(409, 'This topic has no practice questions yet')
    const skill = `drill:${lessonSlug}`
    const seen = await attemptRepo.recentDrillQuestionIds(userId, skill)
    const picked = pickQuestions(pool, DRILL_SIZE, seen)
    const attempt = await attemptRepo.createAssessment(userId, 'DRILL', { skill }, picked.map((q) => q.id))
    return { attemptId: attempt.id, title: lesson.title, questions: picked.map(toPublicQuestion), passPercent: null }
  },
}

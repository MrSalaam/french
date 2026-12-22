import { db } from '@/lib/db'

export const practiceRepo = {
  /** Multiple-choice practice questions from the given lessons, with their options and the correct one marked. */
  mcqPool(lessonIds: string[], take: number) {
    return db.question.findMany({
      where: { lessonId: { in: lessonIds }, type: 'MCQ', purpose: 'PRACTICE', status: 'PUBLISHED', context: null },
      select: { id: true, prompt: true, audioText: true, explanation: true, options: { select: { text: true, isCorrect: true }, orderBy: { order: 'asc' } } },
      take,
    })
  },

  /** Word-order questions: the sentence to build, its word bank and the reason. */
  orderPool(lessonIds: string[], take: number) {
    return db.question.findMany({
      where: { lessonId: { in: lessonIds }, type: 'ORDER', purpose: 'PRACTICE', status: 'PUBLISHED' },
      select: { id: true, prompt: true, acceptedAnswers: true, tokens: true, explanation: true },
      take,
    })
  },

  /** Multiple-choice questions from the given course stages, for a daily challenge pitched at the student's level. */
  dailyPool(stages: [number, number]) {
    return db.question.findMany({
      where: { type: 'MCQ', purpose: 'PRACTICE', status: 'PUBLISHED', context: null, audioText: null, lesson: { module: { stage: { order: { gte: stages[0], lte: stages[1] } } } } },
      select: { id: true, key: true, prompt: true, explanation: true, options: { select: { text: true, isCorrect: true }, orderBy: { order: 'asc' } } },
      orderBy: { key: 'asc' },
    })
  },
}

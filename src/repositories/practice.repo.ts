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

  /** Easy multiple-choice questions from the first two stages, for a daily challenge everyone can try. */
  dailyPool() {
    return db.question.findMany({
      where: { type: 'MCQ', purpose: 'PRACTICE', status: 'PUBLISHED', context: null, audioText: null, lesson: { module: { stage: { order: { lte: 2 } } } } },
      select: { id: true, key: true, prompt: true, explanation: true, options: { select: { text: true, isCorrect: true }, orderBy: { order: 'asc' } } },
      orderBy: { key: 'asc' },
    })
  },
}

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
}

import { db } from '@/lib/db'

export const progressRepo = {
  listLessonProgress(userId: string) {
    return db.lessonProgress.findMany({ where: { userId } })
  },

  studySessionsSince(userId: string, since: Date) {
    return db.studySession.findMany({
      where: { userId, startedAt: { gte: since } },
      select: { startedAt: true, seconds: true, skill: true },
    })
  },

  totalStudySeconds(userId: string) {
    return db.studySession.aggregate({ where: { userId }, _sum: { seconds: true } })
  },
}

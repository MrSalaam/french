import { db } from '@/lib/db'

export const userRepo = {
  findByEmail(email: string) {
    return db.user.findUnique({ where: { email } })
  },

  /** Creates the account and its default profile/settings/goal atomically (one nested write = one transaction). */
  createStudent(input: { email: string; passwordHash: string; displayName: string }) {
    return db.user.create({
      data: {
        email: input.email,
        passwordHash: input.passwordHash,
        profile: { create: { displayName: input.displayName } },
        settings: { create: {} },
        goal: { create: {} },
      },
    })
  },

  getSettings(userId: string) {
    return db.user.findUnique({
      where: { id: userId },
      select: { settings: true, goal: true, profile: true },
    })
  },

  async updateSettings(
    userId: string,
    s: { dailyGoalMinutes: number; newWordsPerDay: number; masteryThreshold: number; targetNclc: number; examDate: Date | null },
  ) {
    await db.$transaction([
      db.userSettings.update({
        where: { userId },
        data: { dailyGoalMinutes: s.dailyGoalMinutes, newWordsPerDay: s.newWordsPerDay, masteryThreshold: s.masteryThreshold },
      }),
      db.learningGoal.update({ where: { userId }, data: { targetNclc: s.targetNclc, examDate: s.examDate } }),
    ])
  },
}

import { db } from '@/lib/db'

const startOfDay = (d = new Date()) => {
  const x = new Date(d)
  x.setUTCHours(0, 0, 0, 0)
  return x
}

export const xpRepo = {
  async total(userId: string) {
    const r = await db.xpEvent.aggregate({ where: { userId }, _sum: { amount: true } })
    return r._sum.amount ?? 0
  },

  today(userId: string) {
    return db.xpEvent.findMany({ where: { userId, createdAt: { gte: startOfDay() } }, select: { source: true, amount: true } })
  },

  /** XP from practice sources today, for the daily cap. */
  async practiceToday(userId: string) {
    const r = await db.xpEvent.aggregate({
      where: { userId, createdAt: { gte: startOfDay() }, source: { notIn: ['lesson', 'assessment', 'daily', 'writing', 'speaking'], not: { startsWith: 'quest:' } } },
      _sum: { amount: true },
    })
    return r._sum.amount ?? 0
  },

  /** Today's daily-challenge result, if the student has already played it. */
  todayDaily(userId: string) {
    return db.xpEvent.findFirst({ where: { userId, source: 'daily', createdAt: { gte: startOfDay() } }, select: { amount: true } })
  },

  async weekXp(userId: string) {
    const monday = startOfDay()
    monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7))
    const r = await db.xpEvent.aggregate({ where: { userId, createdAt: { gte: monday } }, _sum: { amount: true } })
    return r._sum.amount ?? 0
  },

  add(userId: string, rows: { source: string; amount: number }[]) {
    return db.xpEvent.createMany({ data: rows.map((r) => ({ userId, ...r })) })
  },

  /** A practice study session for today that is still being filled in, so many answers make one row, not hundreds. */
  async addStudySeconds(userId: string, seconds: number, skill: string) {
    const recent = await db.studySession.findFirst({
      where: { userId, skill, endedAt: { gte: new Date(Date.now() - 20 * 60 * 1000) } },
      orderBy: { endedAt: 'desc' },
    })
    if (recent) return db.studySession.update({ where: { id: recent.id }, data: { seconds: { increment: seconds }, endedAt: new Date() } })
    return db.studySession.create({ data: { userId, seconds, skill, endedAt: new Date() } })
  },

  // ───── word memory ─────
  async mark(userId: string, fr: string, en: string, knew: boolean) {
    return db.wordMark.upsert({
      where: { userId_fr: { userId, fr } },
      create: { userId, fr, en, knew: knew ? 1 : 0, missed: knew ? 0 : 1, lastKnew: knew },
      update: { en, ...(knew ? { knew: { increment: 1 } } : { missed: { increment: 1 } }), lastKnew: knew },
    })
  },

  /** Words the student has missed more recently than they have mastered. */
  weakWords(userId: string, take: number) {
    return db.wordMark.findMany({ where: { userId, lastKnew: false }, orderBy: { updatedAt: 'desc' }, take, select: { fr: true, en: true } })
  },

  countWeak(userId: string) {
    return db.wordMark.count({ where: { userId, lastKnew: false } })
  },

  /** Words answered correctly at least twice, the last time included. */
  countKnown(userId: string) {
    return db.wordMark.count({ where: { userId, lastKnew: true, knew: { gte: 2 } } })
  },
}

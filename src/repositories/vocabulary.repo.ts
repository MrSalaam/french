import { db } from '@/lib/db'
import type { CardState } from '@/domain/srs'

const itemSelect = { id: true, fr: true, en: true, note: true } as const

export const vocabularyRepo = {
  dueProgress(userId: string, now: Date, take: number) {
    return db.vocabularyProgress.findMany({
      where: { userId, dueAt: { lte: now } },
      orderBy: { dueAt: 'asc' },
      take,
      include: { item: { select: itemSelect } },
    })
  },

  /** Cards from unlocked lessons this student has never seen, in the order they were taught. */
  newItems(userId: string, lessonIds: string[], take: number) {
    return db.vocabularyItem.findMany({
      where: { lessonId: { in: lessonIds }, progress: { none: { userId } } },
      orderBy: { position: 'asc' },
      take,
      select: itemSelect,
    })
  },

  /** Every phrase (French and English) from the given lessons, for dictation. */
  phrasesFor(lessonIds: string[]) {
    return db.vocabularyItem.findMany({ where: { lessonId: { in: lessonIds } }, select: { id: true, fr: true, en: true } })
  },

  /** Phrases from these lessons in course order, so a game can favour the ones the student reached most recently. */
  phrasesOrdered(lessonIds: string[]) {
    return db.vocabularyItem.findMany({ where: { lessonId: { in: lessonIds } }, orderBy: { position: 'asc' }, select: { id: true, fr: true, en: true } })
  },

  countNewAvailable(userId: string, lessonIds: string[]) {
    return db.vocabularyItem.count({ where: { lessonId: { in: lessonIds }, progress: { none: { userId } } } })
  },

  countUnlocked(lessonIds: string[]) {
    return db.vocabularyItem.count({ where: { lessonId: { in: lessonIds } } })
  },

  countIntroducedSince(userId: string, since: Date) {
    return db.vocabularyProgress.count({ where: { userId, createdAt: { gte: since } } })
  },

  countDue(userId: string, now: Date) {
    return db.vocabularyProgress.count({ where: { userId, dueAt: { lte: now } } })
  },

  countStarted(userId: string) {
    return db.vocabularyProgress.count({ where: { userId } })
  },

  countLearned(userId: string) {
    return db.vocabularyProgress.count({ where: { userId, reps: { gte: 2 } } })
  },

  findItem(id: string) {
    return db.vocabularyItem.findUnique({ where: { id }, select: itemSelect })
  },

  findProgress(userId: string, itemId: string) {
    return db.vocabularyProgress.findUnique({ where: { userId_itemId: { userId, itemId } } })
  },

  saveReview(userId: string, itemId: string, state: CardState & { dueAt: Date }, now: Date) {
    const data = { ...state, lastReviewedAt: now }
    return db.vocabularyProgress.upsert({
      where: { userId_itemId: { userId, itemId } },
      update: data,
      create: { userId, itemId, ...data },
    })
  },

  /** The vocabulary bank: unlocked words, optionally filtered by a search term, with this student's memory state. */
  browse(userId: string, lessonIds: string[], q: string, skip: number, take: number) {
    const where = {
      lessonId: { in: lessonIds },
      ...(q ? { OR: [{ fr: { contains: q, mode: 'insensitive' as const } }, { en: { contains: q, mode: 'insensitive' as const } }] } : {}),
    }
    return Promise.all([
      db.vocabularyItem.findMany({
        where,
        orderBy: { position: 'asc' },
        skip,
        take,
        select: { ...itemSelect, progress: { where: { userId }, select: { reps: true, dueAt: true } } },
      }),
      db.vocabularyItem.count({ where }),
    ])
  },
}

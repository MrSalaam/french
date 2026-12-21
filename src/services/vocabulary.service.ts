import { NEW_CARD, isLearned, schedule, type CardState, type Grade } from '@/domain/srs'
import { HttpError } from '@/lib/http'
import { userRepo } from '@/repositories/user.repo'
import { vocabularyRepo } from '@/repositories/vocabulary.repo'
import { getCurriculumForUser } from './curriculum.service'
import { xpService } from './xp.service'

const SESSION_SIZE = 20
const PAGE_SIZE = 40

export interface FlashCard {
  id: string
  fr: string
  en: string
  note: string | null
  isNew: boolean
  state: CardState
}

const startOfToday = () => {
  const d = new Date()
  d.setUTCHours(0, 0, 0, 0)
  return d
}

/** Cards only come from lessons the student has unlocked, so vocabulary never runs ahead of the course. */
export async function unlockedLessonIds(userId: string) {
  const { stages } = await getCurriculumForUser(userId)
  return stages.flatMap((s) => s.modules.flatMap((m) => m.lessons)).filter((l) => l.state !== 'LOCKED').map((l) => l.id)
}

async function dailyNewBudget(userId: string) {
  const [prefs, introduced] = await Promise.all([userRepo.getSettings(userId), vocabularyRepo.countIntroducedSince(userId, startOfToday())])
  const perDay = prefs?.settings?.newWordsPerDay ?? 10
  return { perDay, remaining: Math.max(0, perDay - introduced) }
}

export const vocabularyService = {
  async overview(userId: string) {
    const lessonIds = await unlockedLessonIds(userId)
    const now = new Date()
    const [unlocked, started, learned, due, newAvailable, budget] = await Promise.all([
      vocabularyRepo.countUnlocked(lessonIds),
      vocabularyRepo.countStarted(userId),
      vocabularyRepo.countLearned(userId),
      vocabularyRepo.countDue(userId, now),
      vocabularyRepo.countNewAvailable(userId, lessonIds),
      dailyNewBudget(userId),
    ])
    const newToday = Math.min(newAvailable, budget.remaining)
    const dueInSession = Math.min(SESSION_SIZE, due)
    return { unlocked, started, learned, due, newAvailable, newToday, perDay: budget.perDay, inNextSession: dueInSession + Math.min(SESSION_SIZE - dueInSession, newToday) }
  },

  /** Due reviews first, then new cards up to today's allowance (the student's "new words per day" setting). */
  async session(userId: string): Promise<FlashCard[]> {
    const lessonIds = await unlockedLessonIds(userId)
    const due = await vocabularyRepo.dueProgress(userId, new Date(), SESSION_SIZE)
    const cards: FlashCard[] = due.map((p) => ({
      ...p.item,
      isNew: false,
      state: { ease: p.ease, intervalDays: p.intervalDays, reps: p.reps, lapses: p.lapses },
    }))
    const budget = Math.min(SESSION_SIZE - cards.length, (await dailyNewBudget(userId)).remaining)
    if (budget > 0) {
      const fresh = await vocabularyRepo.newItems(userId, lessonIds, budget)
      cards.push(...fresh.map((i) => ({ ...i, isNew: true, state: NEW_CARD })))
    }
    return cards
  },

  /** The schedule is always computed here from stored state; the client only says which button was pressed. */
  async review(userId: string, itemId: string, grade: Grade) {
    const item = await vocabularyRepo.findItem(itemId)
    if (!item) throw new HttpError(404, 'Card not found')
    const existing = await vocabularyRepo.findProgress(userId, itemId)
    const before: CardState = existing
      ? { ease: existing.ease, intervalDays: existing.intervalDays, reps: existing.reps, lapses: existing.lapses }
      : NEW_CARD
    const now = new Date()
    const next = schedule(before, grade, now)
    await vocabularyRepo.saveReview(userId, itemId, next, now)
    const reward = await xpService.record(userId, { kind: 'review', ok: grade !== 'again', grade, fr: item.fr, en: item.en })
    return { dueAt: next.dueAt.toISOString(), intervalDays: next.intervalDays, learned: isLearned(next), reward }
  },

  async browse(userId: string, q: string, page: number) {
    const lessonIds = await unlockedLessonIds(userId)
    const [rows, total] = await vocabularyRepo.browse(userId, lessonIds, q.trim(), (page - 1) * PAGE_SIZE, PAGE_SIZE)
    return {
      total,
      page,
      pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
      items: rows.map((r) => ({ id: r.id, fr: r.fr, en: r.en, note: r.note, reps: r.progress[0]?.reps ?? null })),
    }
  },
}

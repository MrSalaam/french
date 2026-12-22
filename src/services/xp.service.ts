import { questProgress, type QuestProgress } from '@/domain/quests'
import { DAILY_PRACTICE_CAP, SECONDS_PER_ANSWER, levelFor, xpForAnswer, type LevelInfo, type PracticeKind } from '@/domain/xp'
import { xpRepo } from '@/repositories/xp.repo'

export interface PracticeResult {
  kind: PracticeKind
  ok: boolean
  grade?: string
  combo?: number
  accentOnly?: boolean
  /** The French text, so the answer is remembered against the word. */
  fr?: string
  en?: string
}

export interface Reward {
  awarded: number
  total: number
  level: LevelInfo
  leveledUp: boolean
  questsDone: { id: string; title: string; bonus: number }[]
}

const skillFor = (k: PracticeKind) => (k === 'listen' || k === 'dictation' || k === 'sounds' ? 'listening' : 'vocabulary')

export const xpService = {
  /**
   * Records one practice answer: XP (capped per day), the study time it counts for, what it says about the word,
   * and any daily quest it completes. Returns what to show the student right away.
   */
  async record(userId: string, r: PracticeResult): Promise<Reward> {
    const before = await xpRepo.total(userId)
    const used = await xpRepo.practiceToday(userId)
    const room = Math.max(0, DAILY_PRACTICE_CAP - used)
    const awarded = Math.min(room, xpForAnswer(r.kind, r.ok, { grade: r.grade, combo: r.combo, accentOnly: r.accentOnly }))
    const rows = [{ source: r.kind, amount: awarded }]

    // The event is stored even at 0 so quests (which count answers) still progress once the cap is reached.
    await xpRepo.add(userId, rows)
    await xpRepo.addStudySeconds(userId, SECONDS_PER_ANSWER[r.kind], skillFor(r.kind))
    if (r.fr && r.en) await xpRepo.mark(userId, r.fr.slice(0, 200), r.en.slice(0, 300), r.kind === 'review' ? r.grade !== 'again' : r.ok)

    const questsDone = await this.settleQuests(userId)
    const bonus = questsDone.reduce((n, q) => n + q.bonus, 0)
    const total = before + awarded + bonus
    const level = levelFor(total)
    return { awarded: awarded + bonus, total, level, leveledUp: level.level > levelFor(before).level, questsDone }
  },

  /** XP for finishing a lesson or exam, from the attempt services. Not capped. */
  async award(userId: string, source: 'lesson' | 'assessment' | 'daily' | 'writing' | 'speaking', amount: number) {
    await xpRepo.add(userId, [{ source, amount }])
    await this.settleQuests(userId)
  },

  /** Pays the bonus for each of today's quests that is now complete and has not been paid. */
  async settleQuests(userId: string) {
    const events = await xpRepo.today(userId)
    const paid = new Set(events.filter((e) => e.source.startsWith('quest:')).map((e) => e.source.slice(6)))
    const fresh = questProgress(new Date(), events).filter((q) => q.done && !paid.has(q.id))
    if (fresh.length) await xpRepo.add(userId, fresh.map((q) => ({ source: `quest:${q.id}`, amount: q.bonus })))
    return fresh.map((q) => ({ id: q.id, title: q.title, bonus: q.bonus }))
  },

  /** Everything the home page and session screens show about progress. */
  async summary(userId: string): Promise<{ level: LevelInfo; todayXp: number; weekXp: number; quests: QuestProgress[]; wordsKnown: number; weakWords: number }> {
    await this.settleQuests(userId)
    const [total, events, weekXp, wordsKnown, weakWords] = await Promise.all([xpRepo.total(userId), xpRepo.today(userId), xpRepo.weekXp(userId), xpRepo.countKnown(userId), xpRepo.countWeak(userId)])
    return {
      level: levelFor(total),
      todayXp: events.reduce((n, e) => n + e.amount, 0),
      weekXp,
      quests: questProgress(new Date(), events.filter((e) => !e.source.startsWith('quest:'))).map((q) => ({ ...q, done: q.done || events.some((e) => e.source === `quest:${q.id}`) })),
      wordsKnown,
      weakWords,
    }
  },

  /** Remember a word as one to practise (from the dictionary, for example). */
  async addWord(userId: string, fr: string, en: string) {
    await xpRepo.mark(userId, fr.slice(0, 200), en.slice(0, 300), false)
  },
}

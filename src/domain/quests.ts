import type { PracticeKind } from './xp'

/** What counts towards each quest: how many of today's events came from these sources. */
export interface Quest {
  id: string
  title: string
  target: number
  sources: (PracticeKind | 'lesson' | 'assessment')[]
  bonus: number
  /** Count only correct answers (events worth more than 1 XP). */
  correctOnly?: boolean
}

const POOL: Quest[] = [
  { id: 'words', title: 'Review 10 words', target: 10, sources: ['card', 'review', 'flash', 'match'], bonus: 25 },
  { id: 'quiz', title: 'Answer 5 questions correctly', target: 5, sources: ['quiz', 'build'], bonus: 25, correctOnly: true },
  { id: 'ears', title: 'Train your ears 5 times', target: 5, sources: ['listen', 'dictation', 'sounds'], bonus: 25 },
  { id: 'dictation', title: 'Get 3 dictation phrases right', target: 3, sources: ['dictation'], bonus: 30, correctOnly: true },
  { id: 'lesson', title: 'Finish a lesson', target: 1, sources: ['lesson'], bonus: 40 },
  { id: 'words20', title: 'Review 20 words', target: 20, sources: ['card', 'review', 'flash'], bonus: 35 },
]

/** Three quests a day: every other quest in the pool, starting from a point that moves with the date. Same for everyone. */
export function questsForDay(day: Date): Quest[] {
  const n = Math.floor(day.getTime() / 86_400_000)
  return [0, 1, 2].map((i) => POOL[(n + i * 2) % POOL.length])
}

export interface QuestProgress extends Quest {
  count: number
  done: boolean
}

export function questProgress(day: Date, events: { source: string; amount: number }[]): QuestProgress[] {
  return questsForDay(day).map((q) => {
    const count = events.filter((e) => q.sources.includes(e.source as never) && (!q.correctOnly || e.amount > 1)).length
    return { ...q, count: Math.min(count, q.target), done: count >= q.target }
  })
}

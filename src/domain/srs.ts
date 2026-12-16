// Spaced repetition (a four-button variant of SM-2). Pure functions: the server computes every
// schedule from stored state; the client only uses `previewLabel` to caption the buttons.

export type Grade = 'again' | 'hard' | 'good' | 'easy'
export const GRADES: Grade[] = ['again', 'hard', 'good', 'easy']

export interface CardState {
  ease: number
  intervalDays: number
  reps: number
  lapses: number
}

export const NEW_CARD: CardState = { ease: 2.5, intervalDays: 0, reps: 0, lapses: 0 }

const MIN_EASE = 1.3
const DAY = 24 * 60 * 60 * 1000
export const RELEARN_MINUTES = 10

/** The next state of a card after a review, and when it is due. */
export function schedule(card: CardState, grade: Grade, now: Date): CardState & { dueAt: Date } {
  const { reps, intervalDays } = card
  let { ease, lapses } = card
  let next: number

  if (grade === 'again') {
    // A lapse: forget the streak, make the card harder, show it again in minutes.
    ease = Math.max(MIN_EASE, ease - 0.2)
    lapses += 1
    return { ease, intervalDays: 0, reps: 0, lapses, dueAt: new Date(now.getTime() + RELEARN_MINUTES * 60 * 1000) }
  }

  const nextReps = reps + 1
  if (grade === 'hard') {
    ease = Math.max(MIN_EASE, ease - 0.15)
    next = reps === 0 ? 1 : Math.max(intervalDays + 1, Math.round(intervalDays * 1.2))
  } else if (grade === 'good') {
    next = reps === 0 ? 1 : reps === 1 ? 6 : Math.round(intervalDays * ease)
  } else {
    ease += 0.15
    next = reps === 0 ? 3 : reps === 1 ? 8 : Math.round(intervalDays * ease * 1.3)
  }
  // A passed review always pushes the card at least a day further out than last time.
  next = Math.max(next, intervalDays + 1)
  return { ease: round2(ease), intervalDays: next, reps: nextReps, lapses, dueAt: new Date(now.getTime() + next * DAY) }
}

const round2 = (n: number) => Math.round(n * 100) / 100

/** Short caption for a button: how long until the card comes back if this grade is chosen. */
export function previewLabel(card: CardState, grade: Grade): string {
  if (grade === 'again') return `${RELEARN_MINUTES} min`
  const days = schedule(card, grade, new Date(0)).intervalDays
  if (days < 30) return `${days} d`
  if (days < 365) return `${Math.round(days / 30)} mo`
  return `${(days / 365).toFixed(1)} y`
}

/** A card counts as learned once it has been recalled correctly at least twice in a row. */
export const isLearned = (card: Pick<CardState, 'reps'>) => card.reps >= 2

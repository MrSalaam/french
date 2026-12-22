// How a student's stage maps to the difficulty of the games. Stages are numbered in course order:
// 1 = A1.1, 2 = A1.2, 3 = A2.1, 4 = A2.2, 5 = B1, 6 = B2.

export interface GameLevel {
  /** Shown to the student, e.g. "A2". */
  band: 'A1' | 'A2' | 'B1'
  /** The course stages the daily challenge draws its questions from. */
  stages: [number, number]
  /** Word pairs per round in Match, and how long a word or phrase may be. */
  pairs: number
  maxFr: number
  maxEn: number
  /** How strongly Match favours the lessons the student has just reached (0 to 1). */
  recent: number
}

export function gameLevel(stage: number): GameLevel {
  if (stage <= 2) return { band: 'A1', stages: [1, 2], pairs: 6, maxFr: 24, maxEn: 30, recent: 0.4 }
  if (stage <= 4) return { band: 'A2', stages: [3, 4], pairs: 8, maxFr: 38, maxEn: 46, recent: 0.6 }
  return { band: 'B1', stages: [5, 6], pairs: 10, maxFr: 56, maxEn: 64, recent: 0.7 }
}

// TCF-style practice labs (listening and reading). Pure rules; the server applies them.
//
// The real TCF Canada papers have 39 multiple-choice questions that get harder as they go (listening
// 35 min, reading 60 min). Our labs are short 10-question sets built the same way: four options, one
// right answer, rising difficulty. They give a coarse estimate of your working level, not a TCF score.

export const LAB_SKILLS = ['listening', 'reading'] as const
export type LabSkill = (typeof LAB_SKILLS)[number]

export const LAB_LEVELS = ['A1', 'A2', 'B1', 'B2'] as const
export type LabLevel = (typeof LAB_LEVELS)[number]

/** How many questions a set draws from each level, easiest first (like the real paper's rising difficulty). */
export const LAB_LADDER: Record<LabLevel, number> = { A1: 2, A2: 3, B1: 3, B2: 2 }
export const LAB_SET_SIZE = Object.values(LAB_LADDER).reduce((a, b) => a + b, 0)

/** Official timing (35 min / 60 min for 39 questions) scaled to a 10-question set. */
export const LAB_SECONDS: Record<LabSkill, number> = {
  listening: Math.round((35 * 60 * LAB_SET_SIZE) / 39),
  reading: Math.round((60 * 60 * LAB_SET_SIZE) / 39),
}

/**
 * A full mock exam has the real paper's 39 questions and its real time limits (35 minutes for listening, 60 for reading).
 * The ladder spreads them over the four levels we have questions for, easiest first.
 */
export const MOCK_LADDER: Record<LabLevel, number> = { A1: 8, A2: 10, B1: 11, B2: 10 }
export const MOCK_SET_SIZE = Object.values(MOCK_LADDER).reduce((a, b) => a + b, 0)
export const MOCK_SECONDS: Record<LabSkill, number> = { listening: 35 * 60, reading: 60 * 60 }

export type LabTally = Record<LabLevel, { correct: number; total: number }>

export const emptyLabTally = (): LabTally => ({ A1: { correct: 0, total: 0 }, A2: { correct: 0, total: 0 }, B1: { correct: 0, total: 0 }, B2: { correct: 0, total: 0 } })

export const isLabLevel = (v: string | null | undefined): v is LabLevel => !!v && (LAB_LEVELS as readonly string[]).includes(v)

/**
 * The highest level you secured. A level is secure when you got at least 60% of its questions right, and
 * every level below it is secure too (a lucky B2 answer after failing A2 does not count).
 * Deliberately conservative: with only 10 questions it is better to under- than over-state.
 */
export function estimateLabLevel(tally: LabTally): LabLevel | 'Below A1' {
  let reached: LabLevel | 'Below A1' = 'Below A1'
  for (const level of LAB_LEVELS) {
    const { correct, total } = tally[level]
    if (total === 0 || correct < Math.ceil(total * 0.6)) break
    reached = level
  }
  return reached
}

/**
 * Picks `LAB_LADDER` questions per level, preferring ones not seen recently, topping up from any level
 * if a level has too few. Returns ids in ladder order (easy to hard).
 */
export function composeLabSet<T extends { id: string; level: string | null }>(pool: T[], seen: Set<string>, rand: () => number = Math.random, ladder: Record<LabLevel, number> = LAB_LADDER): T[] {
  const size = Object.values(ladder).reduce((a, b) => a + b, 0)
  const shuffle = <U,>(a: U[]) => {
    const out = [...a]
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[out[i], out[j]] = [out[j], out[i]]
    }
    return out
  }
  const chosen: T[] = []
  const used = new Set<string>()
  for (const level of LAB_LEVELS) {
    const own = pool.filter((q) => q.level === level && !used.has(q.id))
    const fresh = shuffle(own.filter((q) => !seen.has(q.id)))
    const stale = shuffle(own.filter((q) => seen.has(q.id)))
    for (const q of [...fresh, ...stale].slice(0, ladder[level])) {
      chosen.push(q)
      used.add(q.id)
    }
  }
  // A level with too few questions: fill the gap from the nearest harder, then easier, levels.
  if (chosen.length < size) {
    const rest = shuffle(pool.filter((q) => !used.has(q.id)))
    for (const q of rest) {
      if (chosen.length >= size) break
      chosen.push(q)
    }
    chosen.sort((a, b) => LAB_LEVELS.indexOf(a.level as LabLevel) - LAB_LEVELS.indexOf(b.level as LabLevel))
  }
  return chosen
}

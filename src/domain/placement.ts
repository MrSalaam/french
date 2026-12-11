export type PlacementLevel = 'A1' | 'A2' | 'B1' | 'B2'
export const PLACEMENT_LEVELS: PlacementLevel[] = ['A1', 'A2', 'B1', 'B2']

/** Curriculum stage order a student starts at after passing N consecutive placement blocks (0..4). */
const START_STAGE_BY_BLOCKS_PASSED = [1, 2, 4, 5, 6] // A1.1, A1.2, A2.2, B1, B2
const BLOCK_PASS = 0.7

export interface LevelTally {
  correct: number
  total: number
}

/**
 * Conservative estimate: blocks must be passed in order (a lucky B2 score does not skip a failed A1 block),
 * and the student starts one step below the highest passed block so gaps surface early.
 * This is a platform estimate, not a CEFR certificate or a TCF/NCLC result.
 */
export function estimateStage(tally: Record<PlacementLevel, LevelTally>): { stage: number; passed: PlacementLevel[] } {
  const passed: PlacementLevel[] = []
  for (const level of PLACEMENT_LEVELS) {
    const t = tally[level]
    if (t.total === 0 || t.correct / t.total < BLOCK_PASS) break
    passed.push(level)
  }
  return { stage: START_STAGE_BY_BLOCKS_PASSED[passed.length], passed }
}

export function emptyTally(): Record<PlacementLevel, LevelTally> {
  return { A1: { correct: 0, total: 0 }, A2: { correct: 0, total: 0 }, B1: { correct: 0, total: 0 }, B2: { correct: 0, total: 0 } }
}

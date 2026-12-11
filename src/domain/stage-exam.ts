/** Target length of a stage exam; questions are spread evenly across the stage's modules. */
export const STAGE_EXAM_TARGET = 32
/** A module section below this share fails the exam even if the overall score is high. */
export const SECTION_FLOOR_PERCENT = 50

export function questionsPerModule(moduleCount: number, target = STAGE_EXAM_TARGET): number {
  if (moduleCount <= 0) return 0
  return Math.max(3, Math.round(target / moduleCount))
}

export interface Section {
  moduleId: string
  correct: number
  total: number
}

export interface StageExamVerdict {
  passed: boolean
  overallPercent: number
  /** Modules whose section score is under the floor — these are what the student must revisit. */
  weakModuleIds: string[]
  failedBecause: 'score' | 'weak-section' | null
}

/**
 * Passing needs BOTH the overall mastery threshold and the per-section floor, so a learner cannot
 * advance on a strong module while an earlier one is not understood.
 */
export function evaluateStageExam(sections: Section[], threshold: number, floor = SECTION_FLOOR_PERCENT): StageExamVerdict {
  const total = sections.reduce((n, s) => n + s.total, 0)
  const correct = sections.reduce((n, s) => n + s.correct, 0)
  const overallPercent = total === 0 ? 0 : Math.round((correct / total) * 100)
  const weakModuleIds = sections.filter((s) => s.total > 0 && (s.correct / s.total) * 100 < floor).map((s) => s.moduleId)
  const scoreOk = overallPercent >= threshold
  const passed = scoreOk && weakModuleIds.length === 0
  return { passed, overallPercent, weakModuleIds, failedBecause: passed ? null : scoreOk ? 'weak-section' : 'score' }
}

export type ProgressStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'MASTERED'

export interface FlatLesson {
  id: string
  stageOrder: number
  moduleOrder: number
  order: number
}

export interface LessonProgressLite {
  status: ProgressStatus
  bestScore: number
}

export type LessonState = 'LOCKED' | 'AVAILABLE' | 'IN_PROGRESS' | 'COMPLETED'

/** A lesson counts as passed when it is completed/mastered and meets the student's mastery threshold. */
export function isPassed(p: LessonProgressLite | undefined, threshold: number): boolean {
  if (!p) return false
  return (p.status === 'COMPLETED' || p.status === 'MASTERED') && p.bestScore >= threshold
}

export function sortLessons<T extends FlatLesson>(lessons: T[]): T[] {
  return [...lessons].sort(
    (a, b) => a.stageOrder - b.stageOrder || a.moduleOrder - b.moduleOrder || a.order - b.order,
  )
}

/**
 * Sequential prerequisites: a lesson unlocks only when every earlier lesson has been passed.
 * The first not-yet-passed lesson is AVAILABLE (or IN_PROGRESS); everything after it is LOCKED.
 * `placedOutBefore` lets a placement test unlock earlier stages: lessons in stages below it count as passed.
 */
export function resolveLessonStates(
  lessons: FlatLesson[],
  progress: Map<string, LessonProgressLite>,
  threshold: number,
  placedOutBefore = 1,
): Map<string, LessonState> {
  const states = new Map<string, LessonState>()
  let frontierReached = false
  for (const l of sortLessons(lessons)) {
    const p = progress.get(l.id)
    if (l.stageOrder < placedOutBefore || isPassed(p, threshold)) {
      states.set(l.id, 'COMPLETED')
    } else if (!frontierReached) {
      frontierReached = true
      states.set(l.id, p?.status === 'IN_PROGRESS' ? 'IN_PROGRESS' : 'AVAILABLE')
    } else {
      states.set(l.id, 'LOCKED')
    }
  }
  return states
}

export function nextLessonId(lessons: FlatLesson[], states: Map<string, LessonState>): string | null {
  return sortLessons(lessons).find((l) => states.get(l.id) !== 'COMPLETED')?.id ?? null
}

export function percentComplete(states: Map<string, LessonState>): number {
  if (states.size === 0) return 0
  let done = 0
  for (const s of states.values()) if (s === 'COMPLETED') done++
  return Math.round((done / states.size) * 100)
}

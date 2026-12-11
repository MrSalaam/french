import type { ProgressStatus } from './curriculum'

export interface StoredProgress {
  status: ProgressStatus
  bestScore: number
  attempts: number
  completedAt: Date | null
}

/** Progress after a graded attempt: best score only goes up, and a completed lesson never regresses. */
export function nextProgress(existing: StoredProgress | null, scorePercent: number, passed: boolean, now = new Date()): StoredProgress {
  const wasDone = existing?.status === 'COMPLETED' || existing?.status === 'MASTERED'
  const status: ProgressStatus = existing?.status === 'MASTERED' ? 'MASTERED' : wasDone || passed ? 'COMPLETED' : 'IN_PROGRESS'
  return {
    status,
    bestScore: Math.max(existing?.bestScore ?? 0, scorePercent),
    attempts: (existing?.attempts ?? 0) + 1,
    completedAt: existing?.completedAt ?? (passed ? now : null),
  }
}

/** Study time is measured from server timestamps and capped, so a client cannot inflate it. */
export function cappedSeconds(startedAt: Date, submittedAt: Date, capSeconds = 30 * 60): number {
  return Math.max(0, Math.min(capSeconds, Math.round((submittedAt.getTime() - startedAt.getTime()) / 1000)))
}

import { HttpError } from '@/lib/http'
import { LAB_LEVELS, LAB_SECONDS, LAB_SET_SIZE, MOCK_LADDER, MOCK_SECONDS, MOCK_SET_SIZE, composeLabSet, type LabSkill, type LabTally } from '@/domain/lab'
import { attemptRepo } from '@/repositories/attempt.repo'
import { questionRepo } from '@/repositories/question.repo'
import { toPublicQuestion } from './attempt-grading'

export const labService = {
  /**
   * A fresh ten-question set for one skill: two A1, three A2, three B1, two B2 questions, easiest first, preferring
   * questions this student has not met in their last attempts. Grading happens on the server when it is submitted.
   */
  async start(userId: string, skill: LabSkill, mock = false) {
    const pool = await questionRepo.labPool(skill)
    const need = mock ? MOCK_SET_SIZE : LAB_SET_SIZE
    if (pool.length < need) throw new HttpError(409, mock ? 'This mock exam is not available yet' : 'This practice set is not available yet')
    const seen = await attemptRepo.recentLabQuestionIds(userId, skill)
    const picked = mock ? composeLabSet(pool, seen, Math.random, MOCK_LADDER) : composeLabSet(pool, seen)
    const attempt = await attemptRepo.createAssessment(userId, mock ? 'MOCK' : 'LAB', { skill }, picked.map((q) => q.id))
    return { attemptId: attempt.id, skill, questions: picked.map(toPublicQuestion), timeLimitSeconds: mock ? MOCK_SECONDS[skill] : LAB_SECONDS[skill], passPercent: null }
  },

  /** The student's finished mock exams for a skill, newest first, each with the per-level breakdown. */
  async mockHistory(userId: string, skill: LabSkill) {
    const rows = await attemptRepo.labHistory(userId, skill, 10, 'MOCK')
    return rows.map((r) => {
      const res = r.results as { estimatedLevel?: string; tally?: LabTally } | null
      return { at: r.submittedAt!, scorePercent: r.scorePercent ?? 0, level: res?.estimatedLevel ?? null, tally: res?.tally ?? null }
    })
  },

  /** The student's last few finished sets for a skill, for the lab's start screen. */
  async history(userId: string, skill: LabSkill) {
    const rows = await attemptRepo.labHistory(userId, skill, 5)
    return rows.map((r) => {
      const res = r.results as { estimatedLevel?: string; tally?: LabTally } | null
      return { at: r.submittedAt!, scorePercent: r.scorePercent ?? 0, level: res?.estimatedLevel ?? null }
    })
  },

  levels: LAB_LEVELS,
}

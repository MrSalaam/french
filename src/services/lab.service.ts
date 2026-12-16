import { HttpError } from '@/lib/http'
import { LAB_LEVELS, LAB_SECONDS, LAB_SET_SIZE, composeLabSet, type LabSkill, type LabTally } from '@/domain/lab'
import { attemptRepo } from '@/repositories/attempt.repo'
import { questionRepo } from '@/repositories/question.repo'
import { toPublicQuestion } from './attempt-grading'

export const labService = {
  /**
   * A fresh ten-question set for one skill: two A1, three A2, three B1, two B2 questions, easiest first, preferring
   * questions this student has not met in their last attempts. Grading happens on the server when it is submitted.
   */
  async start(userId: string, skill: LabSkill) {
    const pool = await questionRepo.labPool(skill)
    if (pool.length < LAB_SET_SIZE) throw new HttpError(409, 'This practice set is not available yet')
    const seen = await attemptRepo.recentLabQuestionIds(userId, skill)
    const picked = composeLabSet(pool, seen)
    const attempt = await attemptRepo.createAssessment(userId, 'LAB', { skill }, picked.map((q) => q.id))
    return { attemptId: attempt.id, skill, questions: picked.map(toPublicQuestion), timeLimitSeconds: LAB_SECONDS[skill], passPercent: null }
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

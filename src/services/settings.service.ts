import type { SettingsInput } from '@/domain/validation'
import { userRepo } from '@/repositories/user.repo'

export const settingsService = {
  async get(userId: string) {
    const row = await userRepo.getSettings(userId)
    return {
      displayName: row?.profile?.displayName ?? '',
      dailyGoalMinutes: row?.settings?.dailyGoalMinutes ?? 120,
      newWordsPerDay: row?.settings?.newWordsPerDay ?? 10,
      masteryThreshold: row?.settings?.masteryThreshold ?? 80,
      targetNclc: row?.goal?.targetNclc ?? 7,
      examDate: row?.goal?.examDate?.toISOString().slice(0, 10) ?? null,
    }
  },

  update(userId: string, input: SettingsInput) {
    return userRepo.updateSettings(userId, {
      ...input,
      examDate: input.examDate ? new Date(`${input.examDate}T00:00:00.000Z`) : null,
    })
  },
}

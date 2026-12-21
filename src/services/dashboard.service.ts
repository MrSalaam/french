import { computeStreak } from '@/domain/streak'
import { progressRepo } from '@/repositories/progress.repo'
import { userRepo } from '@/repositories/user.repo'
import { getCurriculumForUser } from './curriculum.service'

const DAY = 24 * 60 * 60 * 1000
// French weeks start on Monday.
const WEEK_LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

export async function getDashboard(userId: string) {
  const [curriculum, prefs, sessions, total] = await Promise.all([
    getCurriculumForUser(userId),
    userRepo.getSettings(userId),
    progressRepo.studySessionsSince(userId, new Date(Date.now() - 60 * DAY)),
    progressRepo.totalStudySeconds(userId),
  ])

  const weekAgo = Date.now() - 7 * DAY
  const weekSeconds = sessions.filter((s) => s.startedAt.getTime() >= weekAgo).reduce((n, s) => n + s.seconds, 0)
  const todayKey = new Date().toISOString().slice(0, 10)
  const todaySeconds = sessions
    .filter((s) => s.startedAt.toISOString().slice(0, 10) === todayKey)
    .reduce((n, s) => n + s.seconds, 0)

  // This week, Monday to Sunday: which days had study time.
  const studiedDays = new Set(sessions.map((s) => s.startedAt.toISOString().slice(0, 10)))
  const now = new Date()
  const mondayOffset = (now.getUTCDay() + 6) % 7
  const week = WEEK_LABELS.map((label, i) => {
    const key = new Date(Date.now() + (i - mondayOffset) * DAY).toISOString().slice(0, 10)
    return { label, studied: studiedDays.has(key), today: i === mondayOffset }
  })

  const lessons = curriculum.stages.flatMap((s) => s.modules.flatMap((m) => m.lessons))
  const examDate = prefs?.goal?.examDate ?? null

  return {
    displayName: prefs?.profile?.displayName ?? '',
    currentStage: curriculum.next?.stageCode ?? curriculum.stages.at(-1)?.code ?? 'A1.1',
    overallPercent: curriculum.overallPercent,
    next: curriculum.next,
    targetNclc: prefs?.goal?.targetNclc ?? 7,
    daysToExam: examDate ? Math.ceil((examDate.getTime() - Date.now()) / DAY) : null,
    dailyGoalMinutes: prefs?.settings?.dailyGoalMinutes ?? 120,
    todayMinutes: Math.round(todaySeconds / 60),
    weekMinutes: Math.round(weekSeconds / 60),
    totalMinutes: Math.round((total._sum.seconds ?? 0) / 60),
    week,
    streak: computeStreak(sessions.map((s) => s.startedAt), new Date(), true),
    lessonsCompleted: lessons.filter((l) => l.state === 'COMPLETED').length,
    lessonsTotal: lessons.length,
  }
}

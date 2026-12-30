import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address').max(254),
  password: z
    .string()
    .min(10, 'Password must be at least 10 characters')
    .max(128, 'Password is too long')
    .refine((p) => /[a-zA-Z]/.test(p) && /[0-9]/.test(p), 'Use at least one letter and one number'),
  displayName: z.string().trim().min(1, 'Enter your name').max(60),
})

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password').max(128),
})

export const settingsSchema = z.object({
  dailyGoalMinutes: z.number().int().min(10).max(480),
  newWordsPerDay: z.number().int().min(0).max(50),
  masteryThreshold: z.number().int().min(50).max(100),
  targetNclc: z.number().int().min(4).max(10),
  examDate: z.string().date().nullable(),
})

export const drillStartSchema = z.object({ lessonSlug: z.string().min(1).max(80) })

export const labStartSchema = z.object({ skill: z.enum(['listening', 'reading']), mock: z.boolean().optional() })

export const vocabularyReviewSchema = z.object({
  itemId: z.string().min(1).max(40),
  grade: z.enum(['again', 'hard', 'good', 'easy']),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type SettingsInput = z.infer<typeof settingsSchema>

export const answersSchema = z.object({
  answers: z
    .record(
      z.string().max(40),
      z.object({ optionId: z.string().max(40).optional(), text: z.string().max(300).optional() }),
    )
    .refine((a) => Object.keys(a).length <= 60, 'Too many answers'),
})

export const startPracticeSchema = z.object({ lessonSlug: z.string().min(1).max(80) })

export const startAssessmentSchema = z.union([
  z.object({ moduleId: z.string().min(1).max(40) }),
  z.object({ stageCode: z.string().regex(/^[A-B][1-2](\.[1-2])?$/, 'Unknown stage') }),
  z.object({ placement: z.literal(true) }),
])

export const practiceResultSchema = z.object({
  kind: z.enum(['card', 'review', 'quiz', 'listen', 'dictation', 'flash', 'sounds', 'match', 'build']),
  ok: z.boolean(),
  grade: z.enum(['again', 'hard', 'good', 'easy']).optional(),
  combo: z.number().int().min(0).max(50).optional(),
  accentOnly: z.boolean().optional(),
  fr: z.string().min(1).max(200).optional(),
  en: z.string().min(1).max(300).optional(),
})

export const wordMarkSchema = z.object({ fr: z.string().min(1).max(200), en: z.string().min(1).max(300) })

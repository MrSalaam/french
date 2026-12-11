import { HttpError } from '@/lib/http'
import { gradeAttempt, type Answer, type GradableQuestion, type QuestionResult } from '@/domain/grading'
import { questionRepo } from '@/repositories/question.repo'

type DbQuestion = Awaited<ReturnType<typeof questionRepo.byIds>>[number]

/** What the browser is allowed to see before submitting: no correctness flags, no accepted answers, no explanations. */
export interface PublicQuestion {
  id: string
  type: 'MCQ' | 'TYPED' | 'ORDER'
  prompt: string
  audioText: string | null
  context: string | null
  tokens: string[]
  options: { id: string; text: string }[]
}

/** Revealed only after a submission has been graded and stored. */
export interface RevealedResult extends QuestionResult {
  correctOptionId?: string
  correctAnswer?: string
}

function shuffled<T>(a: T[]): T[] {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function toPublicQuestion(q: DbQuestion): PublicQuestion {
  return {
    id: q.id,
    type: q.type,
    prompt: q.prompt,
    audioText: q.audioText,
    context: q.context,
    tokens: shuffled(q.tokens),
    options: shuffled(q.options).map((o) => ({ id: o.id, text: o.text })),
  }
}

const toGradable = (q: DbQuestion): GradableQuestion => ({
  id: q.id,
  type: q.type,
  acceptedAnswers: q.acceptedAnswers,
  explanation: q.explanation,
  options: q.options.map((o) => ({ id: o.id, isCorrect: o.isCorrect, feedback: o.feedback })),
})

/** Loads the questions stored on an attempt (in their original order) and grades the submitted answers. */
export async function gradeStored(questionIds: string[], answers: Record<string, Answer>) {
  const rows = await questionRepo.byIds(questionIds)
  const byId = new Map(rows.map((q) => [q.id, q]))
  const ordered = questionIds.map((id) => byId.get(id)).filter((q): q is DbQuestion => !!q)
  if (ordered.length !== questionIds.length) throw new HttpError(409, 'Some questions in this attempt are no longer available')

  const graded = gradeAttempt(ordered.map(toGradable), answers)
  const revealed: RevealedResult[] = graded.results.map((r) => {
    const q = byId.get(r.questionId)!
    return {
      ...r,
      correctOptionId: q.type === 'MCQ' ? q.options.find((o) => o.isCorrect)?.id : undefined,
      correctAnswer: q.type !== 'MCQ' ? q.acceptedAnswers[0] : undefined,
    }
  })
  return { ...graded, revealed, questions: ordered }
}

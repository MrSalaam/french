import { blocksSchema } from '../src/domain/content-blocks'
import { normaliseAnswer } from '../src/domain/grading'
import { CURRICULUM } from './curriculum'
import { DEEP } from './deep'
import { ASSESSMENTS, LESSON_CONTENT, PLACEMENT } from './index'
import { LABS } from './labs'
import { LAB_LADDER, LAB_LEVELS } from '../src/domain/lab'
import type { QuestionSeed } from './types'

const MIN_PRACTICE_POOL = 10 // attempts show 8, so retries can vary

function checkQuestion(q: QuestionSeed, where: string, errors: string[]) {
  const at = `${where} “${q.prompt.slice(0, 50)}”`
  if (!q.prompt.trim()) errors.push(`${where}: empty prompt`)
  if (!q.why.trim()) errors.push(`${at}: missing explanation`)
  if (q.type === 'MCQ') {
    if (q.options.length < 3 || q.options.length > 5) errors.push(`${at}: needs 3–5 options`)
    const texts = q.options.map((o) => o.trim().toLowerCase())
    if (new Set(texts).size !== texts.length) errors.push(`${at}: duplicate options`)
    if (q.options.some((o) => !o.trim())) errors.push(`${at}: empty option`)
  } else if (q.type === 'TYPED') {
    if (q.accept.length === 0 || q.accept.some((a) => !a.trim())) errors.push(`${at}: needs at least one accepted answer`)
  } else {
    const joined = normaliseAnswer(q.tokens.join(' '))
    if (joined !== normaliseAnswer(q.sentence)) errors.push(`${at}: tokens do not spell the sentence`)
    if (q.tokens.length < 2) errors.push(`${at}: word-order needs at least 2 tokens`)
  }
}

/** Returns every authoring problem found; an empty array means the content is safe to seed. */
export function validateContent(): string[] {
  const errors: string[] = []
  const lessons = new Map(CURRICULUM.flatMap((s) => s.modules.flatMap((m) => m.lessons.map((l) => [l.slug, l.kind] as const))))
  const modules = new Set(CURRICULUM.flatMap((s) => s.modules.map((m) => m.slug)))

  for (const [slug, content] of Object.entries(LESSON_CONTENT)) {
    const kind = lessons.get(slug)
    if (!kind) {
      errors.push(`${slug}: content exists but the lesson is not in the curriculum`)
      continue
    }
    const parsed = blocksSchema.safeParse(content.blocks)
    if (!parsed.success) errors.push(`${slug}: invalid blocks — ${parsed.error.issues[0]?.message}`)
    if (kind !== 'REVIEW' && content.questions.length < MIN_PRACTICE_POOL) {
      errors.push(`${slug}: only ${content.questions.length} practice questions (need ${MIN_PRACTICE_POOL}+)`)
    }
    const prompts = content.questions.map((q) => `${q.prompt.trim().toLowerCase()}|${'audio' in q ? q.audio ?? '' : ''}`)
    if (new Set(prompts).size !== prompts.length) errors.push(`${slug}: duplicate question prompts`)
    content.questions.forEach((q, i) => checkQuestion(q, `${slug}#${i + 1}`, errors))
  }
  for (const slug of Object.keys(DEEP)) if (!lessons.has(slug)) errors.push(`${slug}: extended content for a lesson that is not in the curriculum`)
  // A module is either fully authored or not started: a half-written module would strand students.
  for (const stage of CURRICULUM) {
    for (const mod of stage.modules) {
      const authored = mod.lessons.filter((l) => LESSON_CONTENT[l.slug]).length
      if (authored > 0 && authored < mod.lessons.length) errors.push(`${mod.slug}: only ${authored} of ${mod.lessons.length} lessons have content`)
      if (authored > 0 && !ASSESSMENTS[mod.slug]) errors.push(`${mod.slug}: authored module has no assessment`)
    }
  }
  for (const [moduleSlug, a] of Object.entries(ASSESSMENTS)) {
    if (!modules.has(moduleSlug)) errors.push(`${moduleSlug}: assessment for an unknown module`)
    if (a.questions.length < a.count) errors.push(`${moduleSlug}: assessment has ${a.questions.length} questions but asks for ${a.count}`)
    a.questions.forEach((q, i) => checkQuestion(q, `${moduleSlug}:asm#${i + 1}`, errors))
  }
  const levels = ['A1', 'A2', 'B1', 'B2']
  for (const lvl of levels) {
    const n = PLACEMENT.filter((q) => q.type === 'MCQ' && q.level === lvl).length
    if (n < 6) errors.push(`placement ${lvl}: only ${n} questions (need 6)`)
  }
  PLACEMENT.forEach((q, i) => checkQuestion(q, `placement#${i + 1}`, errors))

  // TCF-style labs: four options, a level, and the material the skill needs (audio to listen to / a passage to read).
  for (const [skill, items] of Object.entries(LABS)) {
    items.forEach((q, i) => {
      const where = `lab:${skill}#${i + 1}`
      checkQuestion(q, where, errors)
      if (q.type !== 'MCQ') return errors.push(`${where}: lab items must be multiple choice`)
      if (q.options.length !== 4) errors.push(`${where}: TCF items have exactly 4 options`)
      if (!q.level || !(LAB_LEVELS as readonly string[]).includes(q.level)) errors.push(`${where}: missing or invalid level`)
      if (skill === 'listening' && !q.audio) errors.push(`${where}: listening item has no audio`)
      if (skill === 'reading' && !q.context) errors.push(`${where}: reading item has no passage`)
    })
    const keys = items.map((q) => `${q.prompt.trim().toLowerCase()}|${'audio' in q ? q.audio ?? '' : ''}|${'context' in q ? q.context ?? '' : ''}`)
    if (new Set(keys).size !== keys.length) errors.push(`lab:${skill}: duplicate items`)
    for (const level of LAB_LEVELS) {
      const n = items.filter((q) => q.type === 'MCQ' && q.level === level).length
      if (n < LAB_LADDER[level] * 2) errors.push(`lab:${skill} ${level}: only ${n} items (need ${LAB_LADDER[level] * 2}+ so sets vary)`)
    }
  }
  return errors
}

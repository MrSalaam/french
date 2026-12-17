import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/generated/prisma/client'
import { CURRICULUM } from '../content/curriculum'
import { ASSESSMENTS, LESSON_CONTENT, PLACEMENT } from '../content'
import { validateContent } from '../content/validate'
import { collectVocabulary } from '../content/vocabulary'
import { LABS } from '../content/labs'
import type { QuestionSeed } from '../content/types'

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) })

const SKILL: Record<string, string> = {
  GRAMMAR: 'grammar', VOCABULARY: 'vocabulary', LISTENING: 'listening', READING: 'reading',
  SPEAKING: 'speaking', WRITING: 'writing', REVIEW: 'review',
}

/** Runs independent writes a few at a time: each is a network round trip, so this is much faster than one by one. */
async function inBatches<T>(items: T[], fn: (item: T, index: number) => Promise<unknown>, size = 8) {
  for (let i = 0; i < items.length; i += size) {
    await Promise.all(items.slice(i, i + size).map((item, j) => fn(item, i + j)))
  }
}

/** Writes one question (and its options) in place, keyed by a stable authoring key. */
async function upsertQuestion(
  key: string,
  q: QuestionSeed,
  scope: { purpose: 'PRACTICE' | 'ASSESSMENT' | 'PLACEMENT' | 'LAB'; lessonId?: string; moduleId?: string; level?: string; topic: string; skill: string },
) {
  const accepted = q.type === 'TYPED' ? q.accept : q.type === 'ORDER' ? [q.sentence] : []
  const data = {
    type: q.type,
    purpose: scope.purpose,
    lessonId: scope.lessonId ?? null,
    moduleId: scope.moduleId ?? null,
    level: scope.level ?? (q.type === 'MCQ' ? q.level ?? null : null),
    prompt: q.prompt,
    audioText: ('audio' in q && q.audio) || null,
    context: ('context' in q && q.context) || null,
    acceptedAnswers: accepted,
    tokens: q.type === 'ORDER' ? q.tokens : [],
    explanation: q.why,
    topic: scope.topic,
    skill: scope.skill,
  }
  const row = await db.question.upsert({ where: { key }, update: data, create: { key, ...data } })
  if (q.type === 'MCQ') {
    for (const [order, text] of q.options.entries()) {
      const opt = { text, isCorrect: order === 0 }
      await db.answerOption.upsert({
        where: { questionId_order: { questionId: row.id, order } },
        update: opt,
        create: { questionId: row.id, order, ...opt },
      })
    }
    await db.answerOption.deleteMany({ where: { questionId: row.id, order: { gte: q.options.length } } })
  }
  return row.id
}

/** Idempotent: re-running updates authored fields in place and never touches student progress. */
async function main() {
  const problems = validateContent()
  if (problems.length) {
    console.error(`Content validation failed (${problems.length}):\n- ${problems.join('\n- ')}`)
    process.exitCode = 1
    return
  }

  // SEED_ONLY=labs re-seeds just the TCF-style question banks (fast), for when only those changed.
  const labsOnly = process.env.SEED_ONLY === 'labs'
  const lessonIds = new Map<string, string>()
  for (const [si, stage] of labsOnly ? [] : CURRICULUM.entries()) {
    const s = await db.curriculumStage.upsert({
      where: { code: stage.code },
      update: { order: si + 1, title: stage.title, description: stage.description },
      create: { order: si + 1, code: stage.code, title: stage.title, description: stage.description },
    })
    // (stageId, order) is unique: park existing modules out of the way so inserting a module mid-stage
    // (or reordering) cannot collide. The upserts below put every module at its final position.
    await db.module.updateMany({ where: { stageId: s.id }, data: { order: { increment: 1000 } } })
    for (const [mi, mod] of stage.modules.entries()) {
      const mdl = await db.module.upsert({
        where: { slug: mod.slug },
        update: { order: mi + 1, title: mod.title, objective: mod.objective, stageId: s.id },
        create: { order: mi + 1, slug: mod.slug, title: mod.title, objective: mod.objective, stageId: s.id },
      })
      const assessment = ASSESSMENTS[mod.slug]
      if (assessment) {
        await db.moduleAssessment.upsert({
          where: { moduleId: mdl.id },
          update: { questionCount: assessment.count },
          create: { moduleId: mdl.id, questionCount: assessment.count },
        })
        const keep: string[] = []
        await inBatches(assessment.questions, (q, i) => {
          const key = `${mod.slug}:a:${i + 1}`
          keep.push(key)
          return upsertQuestion(key, q, { purpose: 'ASSESSMENT', moduleId: mdl.id, topic: mod.title, skill: 'assessment' })
        })
        await db.question.deleteMany({ where: { moduleId: mdl.id, purpose: 'ASSESSMENT', key: { notIn: keep } } })
      }
      // Same for lessons: (moduleId, order) is unique.
      await db.lesson.updateMany({ where: { moduleId: mdl.id }, data: { order: { increment: 1000 } } })
      for (const [li, lesson] of mod.lessons.entries()) {
        const data = { order: li + 1, title: lesson.title, kind: lesson.kind, objective: lesson.objective, minutes: lesson.minutes ?? 20 }
        const l = await db.lesson.upsert({
          where: { slug: lesson.slug },
          update: { ...data, moduleId: mdl.id },
          create: { ...data, slug: lesson.slug, moduleId: mdl.id },
        })
        lessonIds.set(lesson.slug, l.id)
        const content = LESSON_CONTENT[lesson.slug]
        if (!content) continue
        await db.lessonContent.upsert({
          where: { lessonId: l.id },
          update: { blocks: content.blocks },
          create: { lessonId: l.id, blocks: content.blocks },
        })
        const keep: string[] = []
        await inBatches(content.questions, (q, i) => {
          const key = `${lesson.slug}:p:${i + 1}`
          keep.push(key)
          return upsertQuestion(key, q, { purpose: 'PRACTICE', lessonId: l.id, topic: lesson.title, skill: SKILL[lesson.kind] })
        })
        await db.question.deleteMany({ where: { lessonId: l.id, purpose: 'PRACTICE', key: { notIn: keep } } })
      }
    }
  }

  // Vocabulary bank: one card per phrase-table entry. Keyed by the phrase, so re-seeding updates in place and
  // students' card progress survives; a card is only deleted when its phrase left the content and nobody has studied it.
  const vocab = labsOnly ? [] : collectVocabulary()
  await inBatches(vocab, (v) => {
    const lessonId = lessonIds.get(v.lessonSlug)
    if (!lessonId) throw new Error(`vocabulary: unknown lesson ${v.lessonSlug}`)
    const data = { fr: v.fr, en: v.en, note: v.note ?? null, lessonId, position: v.position }
    return db.vocabularyItem.upsert({ where: { key: v.key }, update: data, create: { key: v.key, ...data } })
  })
  if (!labsOnly) await db.vocabularyItem.deleteMany({ where: { key: { notIn: vocab.map((v) => v.key) }, progress: { none: {} } } })

  // TCF-style labs: one question bank per skill (listening / reading).
  for (const [skill, items] of Object.entries(LABS)) {
    const keepLab: string[] = []
    await inBatches(items, (q, i) => {
      const key = `lab:${skill}:${String(i + 1).padStart(2, '0')}`
      keepLab.push(key)
      return upsertQuestion(key, q, { purpose: 'LAB', topic: `TCF-style ${skill}`, skill })
    })
    await db.question.deleteMany({ where: { purpose: 'LAB', skill, key: { notIn: keepLab } } })
  }

  const keepPlacement: string[] = []
  await inBatches(PLACEMENT, (q, i) => {
    const key = `placement:${String(i + 1).padStart(2, '0')}`
    keepPlacement.push(key)
    return upsertQuestion(key, q, { purpose: 'PLACEMENT', topic: 'Placement', skill: 'placement' })
  })
  await db.question.deleteMany({ where: { purpose: 'PLACEMENT', key: { notIn: keepPlacement } } })

  const [stages, modules, lessons, questions, content, words] = await Promise.all([
    db.curriculumStage.count(), db.module.count(), db.lesson.count(), db.question.count(), db.lessonContent.count(), db.vocabularyItem.count(),
  ])
  console.log(`Seeded ${stages} stages, ${modules} modules, ${lessons} lessons (${content} with content), ${questions} questions, ${words} vocabulary cards`)
}

/** The seed is idempotent, so a dropped connection is safe to retry from the start. */
async function run() {
  for (let attempt = 1; ; attempt++) {
    try {
      await main()
      return
    } catch (e) {
      // Only network trouble is worth retrying; a bug in the content or the code should fail straight away.
      const text = `${(e as { code?: string }).code ?? ''} ${(e as Error).message}`
      const transient = /ETIMEDOUT|ECONNRESET|ECONNREFUSED|ENOTFOUND|ConnectionClosed|P1001|P1002|P1017|terminating connection|timeout/i.test(text)
      if (!transient || attempt >= 12) throw e
      console.error(`Seed attempt ${attempt} failed (${(e as Error).message.split('\n')[0]}); retrying...`)
      await new Promise((r) => setTimeout(r, Math.min(5000 * attempt, 30000)))
    }
  }
}

run().finally(() => db.$disconnect())

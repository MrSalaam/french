import { db } from '@/lib/db'

export const lessonRepo = {
  bySlug(slug: string) {
    return db.lesson.findFirst({
      where: { slug, status: 'PUBLISHED' },
      include: { content: true, module: { include: { stage: true, assessment: true } } },
    })
  },

  moduleById(id: string) {
    return db.module.findFirst({
      where: { id, status: 'PUBLISHED' },
      include: { stage: true, assessment: true },
    })
  },

  stageByCode(code: string) {
    return db.curriculumStage.findFirst({
      where: { code, status: 'PUBLISHED' },
      include: { modules: { where: { status: 'PUBLISHED' }, orderBy: { order: 'asc' }, select: { id: true, title: true } } },
    })
  },

  /** Highest stage order with at least one published lesson, so placement cannot send students past real content. */
  async highestStageWithLessons() {
    const row = await db.curriculumStage.findFirst({
      where: { status: 'PUBLISHED', modules: { some: { lessons: { some: { status: 'PUBLISHED' } } } } },
      orderBy: { order: 'desc' },
      select: { order: true },
    })
    return row?.order ?? 1
  },
}

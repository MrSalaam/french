import { db } from '@/lib/db'

const select = {
  slug: true,
  title: true,
  objective: true,
  module: { select: { title: true, stage: { select: { code: true, order: true } } } },
  content: { select: { blocks: true } },
} as const

export const grammarRepo = {
  /** Every published grammar lesson, in teaching order, with its notes (not its practice questions). */
  lessons() {
    return db.lesson.findMany({
      where: { kind: 'GRAMMAR', status: 'PUBLISHED' },
      orderBy: [{ module: { stage: { order: 'asc' } } }, { module: { order: 'asc' } }, { order: 'asc' }],
      select,
    })
  },

  /** Just enough to start a drill: the lesson's id and title, if it is a published grammar lesson. */
  idBySlug(slug: string) {
    return db.lesson.findFirst({ where: { slug, kind: 'GRAMMAR', status: 'PUBLISHED' }, select: { id: true, title: true } })
  },

  bySlug(slug: string) {
    return db.lesson.findFirst({ where: { slug, kind: 'GRAMMAR', status: 'PUBLISHED' }, select })
  },
}

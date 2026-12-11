import { db } from '@/lib/db'

export const curriculumRepo = {
  /** Published curriculum tree, in teaching order. Drafts never reach students. */
  listPublishedTree() {
    return db.curriculumStage.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { order: 'asc' },
      include: {
        modules: {
          where: { status: 'PUBLISHED' },
          orderBy: { order: 'asc' },
          include: {
            lessons: { where: { status: 'PUBLISHED' }, orderBy: { order: 'asc' } },
            assessment: { where: { status: 'PUBLISHED' } },
          },
        },
      },
    })
  },
}

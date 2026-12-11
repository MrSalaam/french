import { db } from '@/lib/db'

export const sessionRepo = {
  create(userId: string, tokenHash: string, expiresAt: Date) {
    return db.session.create({ data: { userId, tokenHash, expiresAt } })
  },

  findValid(tokenHash: string) {
    return db.session.findFirst({
      where: { tokenHash, expiresAt: { gt: new Date() } },
      include: { user: { select: { id: true, email: true, role: true, profile: true } } },
    })
  },

  deleteByHash(tokenHash: string) {
    return db.session.deleteMany({ where: { tokenHash } })
  },

  deleteExpired() {
    return db.session.deleteMany({ where: { expiresAt: { lte: new Date() } } })
  },
}

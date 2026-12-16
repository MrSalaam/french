import { db } from '@/lib/db'

export const audioRepo = {
  findByKey(key: string) {
    return db.audioClip.findUnique({ where: { key }, select: { data: true, mime: true } })
  },
}

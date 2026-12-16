/**
 * Loads recorded clips (<key>.mp3 files) into the AudioClip table. Safe to re-run: existing clips are kept.
 *
 *   npx tsx scripts/audio-import.ts <manifest.json> <clips-dir>
 *
 * Uses DATABASE_URL (dev DB by default; export it to target production).
 */
import 'dotenv/config'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/generated/prisma/client'
import { AUDIO_VOICE } from '../src/lib/audio-key'

const [manifestPath, clipsDir] = process.argv.slice(2)
if (!manifestPath || !clipsDir) throw new Error('usage: npx tsx scripts/audio-import.ts <manifest.json> <clips-dir>')

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) })
const BATCH = 8

async function main() {
  const items = JSON.parse(readFileSync(manifestPath, 'utf-8')) as { key: string; text: string }[]
  const have = new Set((await db.audioClip.findMany({ select: { key: true } })).map((c) => c.key))
  const todo = items.filter((i) => !have.has(i.key) && existsSync(join(clipsDir, `${i.key}.mp3`)))
  const missingFiles = items.filter((i) => !have.has(i.key) && !existsSync(join(clipsDir, `${i.key}.mp3`))).length
  console.log(`${items.length} phrases, ${have.size} already in the database, importing ${todo.length}${missingFiles ? `, ${missingFiles} have no recording yet` : ''}`)

  let done = 0
  for (let i = 0; i < todo.length; i += BATCH) {
    await Promise.all(
      todo.slice(i, i + BATCH).map(async ({ key, text }) => {
        const data = new Uint8Array(readFileSync(join(clipsDir, `${key}.mp3`)))
        // 48 kbit/s constant bitrate, so size gives the duration.
        await db.audioClip.upsert({
          where: { key },
          update: {},
          create: { key, text, voice: AUDIO_VOICE, mime: 'audio/mpeg', data, durationMs: Math.round((data.byteLength * 8) / 48) },
        })
      }),
    )
    done += Math.min(BATCH, todo.length - i)
    if (done % 200 === 0 || done === todo.length) console.log(`  ${done}/${todo.length}`)
  }
  const total = await db.audioClip.count()
  const [{ bytes }] = await db.$queryRaw<{ bytes: bigint }[]>`SELECT COALESCE(SUM(LENGTH(data)), 0)::bigint AS bytes FROM "AudioClip"`
  console.log(`Done: ${total} clips in the database (${(Number(bytes) / 1024 / 1024).toFixed(1)} MB).`)
}

main()
  .catch((e) => {
    console.error(e.message)
    process.exitCode = 1
  })
  .finally(() => db.$disconnect())

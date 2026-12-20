/**
 * Loads the file made by dictionary-build.ts into the DictionaryEntry table, replacing what is there.
 *   DATABASE_URL=... npx tsx scripts/dictionary-import.ts dictionary.jsonl
 * Use the pooled connection string; the load is batched and retried on transient network errors.
 */
import 'dotenv/config'
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/generated/prisma/client'

const file = process.argv[2]
if (!file) {
  console.error('usage: dictionary-import.ts <dictionary.jsonl>')
  process.exit(1)
}
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) })
const BATCH = 1500
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function insert(rows: Record<string, unknown>[]) {
  for (let attempt = 1; ; attempt++) {
    try {
      await db.dictionaryEntry.createMany({ data: rows as never })
      return
    } catch (e) {
      if (attempt >= 6) throw e
      await sleep(1500 * attempt)
    }
  }
}

async function main() {
  await db.$executeRawUnsafe('TRUNCATE TABLE "DictionaryEntry" RESTART IDENTITY')
  let batch: Record<string, unknown>[] = []
  let total = 0
  const rl = createInterface({ input: createReadStream(file), crlfDelay: Infinity })
  for await (const line of rl) {
    if (!line.trim()) continue
    batch.push(JSON.parse(line))
    if (batch.length >= BATCH) {
      await insert(batch)
      total += batch.length
      batch = []
      if (total % 30000 < BATCH) console.log(`${total} rows`)
    }
  }
  if (batch.length) {
    await insert(batch)
    total += batch.length
  }
  console.log(`Done: ${total} entries, ${await db.dictionaryEntry.count()} in the table`)
  await db.$disconnect()
}
main().catch((e) => {
  console.error(e)
  process.exit(1)
})

/**
 * Writes the list of phrases to record: every French text the app can speak, with its audio key.
 *
 *   npx tsx scripts/audio-manifest.ts <output.json>
 *
 * Next step: scripts/audio/synthesise.py records them; then scripts/audio-import.ts loads the clips.
 */
import { writeFileSync } from 'node:fs'
import { collectSpeakTexts } from '../content/audio-texts'
import { audioKey } from '../src/lib/audio-key'

const out = process.argv[2]
if (!out) throw new Error('usage: npx tsx scripts/audio-manifest.ts <output.json>')
const items = collectSpeakTexts().map((text) => ({ key: audioKey(text), text }))
writeFileSync(out, JSON.stringify(items, null, 1), 'utf-8')
console.log(`${items.length} phrases written to ${out}`)

import { describe, expect, it } from 'vitest'
import { AUDIO_KEY_PATTERN, audioKey, normaliseSpeakText } from '@/lib/audio-key'
import { parseByteRange } from '@/lib/http-range'
import { collectSpeakTexts } from '../content/audio-texts'

describe('audio keys', () => {
  it('are stable, well-formed and ignore extra whitespace', () => {
    const k = audioKey('Bonjour, je m’appelle Karim.')
    expect(k).toMatch(AUDIO_KEY_PATTERN)
    expect(audioKey('  Bonjour,   je m’appelle Karim. ')).toBe(k)
    expect(audioKey('Bonjour, je m’appelle Karim')).not.toBe(k)
  })

  it('give every text the app can speak its own key', () => {
    const texts = collectSpeakTexts()
    expect(texts.length).toBeGreaterThan(1000)
    expect(new Set(texts.map(audioKey)).size).toBe(texts.length)
    for (const t of texts) expect(normaliseSpeakText(t)).toBe(t)
  })
})

describe('byte ranges (required by iOS Safari for audio)', () => {
  it('parses open, closed and suffix ranges', () => {
    expect(parseByteRange(null, 1000)).toBeNull()
    expect(parseByteRange('bytes=0-', 1000)).toEqual({ start: 0, end: 999 })
    expect(parseByteRange('bytes=0-1', 1000)).toEqual({ start: 0, end: 1 })
    expect(parseByteRange('bytes=500-2000', 1000)).toEqual({ start: 500, end: 999 })
    expect(parseByteRange('bytes=-100', 1000)).toEqual({ start: 900, end: 999 })
  })

  it('rejects ranges outside the file and ignores garbage', () => {
    expect(parseByteRange('bytes=1000-', 1000)).toBe('unsatisfiable')
    expect(parseByteRange('bytes=900-100', 1000)).toBe('unsatisfiable')
    expect(parseByteRange('bytes=-0', 1000)).toBe('unsatisfiable')
    expect(parseByteRange('items=0-1', 1000)).toBeNull()
    expect(parseByteRange('bytes=0-1,5-6', 1000)).toBeNull()
  })
})

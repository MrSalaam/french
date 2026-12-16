// Shared by the generator script, the API route and the browser, so it must stay synchronous and
// dependency-free: the browser has to know a clip's key inside the tap handler (iOS only plays audio
// that starts synchronously from a tap), which rules out async crypto.subtle.

// Canadian French (TCF Canada). Changing the voice changes every key, so clips would need regenerating.
export const AUDIO_LANGUAGE = 'fr-CA'
export const AUDIO_VOICE = 'fr-CA-Neural2-A'

/** The exact text we speak: whitespace collapsed so equivalent strings share one recording. */
export const normaliseSpeakText = (text: string) => text.replace(/\s+/g, ' ').trim()

// cyrb53 string hash (public domain). Two seeds give 106 bits, plenty for a few thousand clips.
function cyrb53(str: string, seed: number) {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

export function audioKey(text: string): string {
  const s = `${AUDIO_VOICE}|${normaliseSpeakText(text)}`
  return cyrb53(s, 0).toString(16).padStart(14, '0') + cyrb53(s, 1).toString(16).padStart(14, '0')
}

export const AUDIO_KEY_PATTERN = /^[0-9a-f]{28}$/

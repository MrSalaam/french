'use client'

// Browser text-to-speech. A development fallback only: lesson/exam audio will come from stored
// generated recordings (Phase 4). Voice quality depends on the student's browser and OS.
//
// Mobile notes (Android Chrome, iOS Safari):
// - speech must start from a tap; auto-play on page load is silently blocked until the first tap.
// - cancel() immediately followed by speak() often produces no sound, so only cancel when needed.
// - voices load asynchronously, so we re-pick on `voiceschanged`.
// - the utterance must stay referenced until it ends or Chrome may garbage-collect it mid-speech.
let frVoice: SpeechSynthesisVoice | null = null
let current: SpeechSynthesisUtterance | null = null
let unlocked = false

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  const french = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('fr'))
  // Prefer on-device voices (they work offline and start faster), then Canadian, then France.
  const rank = (v: SpeechSynthesisVoice) =>
    (v.localService ? 0 : 10) + (v.lang.replace('_', '-') === 'fr-CA' ? 0 : v.lang.replace('_', '-') === 'fr-FR' ? 1 : 2)
  frVoice = french.sort((a, b) => rank(a) - rank(b))[0] ?? null
}

if (ttsSupported()) {
  pickVoice()
  window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
  // Browsers only allow speech after a user gesture; the first tap anywhere unlocks it.
  const unlock = () => {
    if (unlocked) return
    unlocked = true
    window.removeEventListener('pointerdown', unlock)
    window.removeEventListener('touchend', unlock)
  }
  window.addEventListener('pointerdown', unlock)
  window.addEventListener('touchend', unlock)
}

/** True once the student has tapped the page, so auto-play is allowed. */
export const audioUnlocked = () => unlocked

export function speak(text: string, rate = 0.85) {
  if (!ttsSupported()) return
  const synth = window.speechSynthesis
  if (!frVoice) pickVoice()
  // Only cancel if something is actually playing/queued; an unconditional cancel() mutes mobile.
  const interrupted = synth.speaking || synth.pending
  if (interrupted) synth.cancel()
  if (synth.paused) synth.resume()

  const u = new SpeechSynthesisUtterance(text)
  u.lang = frVoice?.lang.replace('_', '-') ?? 'fr-FR'
  if (frVoice) u.voice = frVoice
  u.rate = rate
  u.onend = u.onerror = () => {
    if (current === u) current = null
  }
  current = u
  // Start synchronously (iOS needs this inside the tap); only wait after a cancel(), which
  // lets mobile engines reset before the new utterance.
  if (interrupted) window.setTimeout(() => synth.speak(u), 80)
  else synth.speak(u)
}

'use client'

// Browser text-to-speech. A development fallback only: lesson/exam audio will come from stored
// generated recordings (Phase 4). Voice quality depends on the student's browser and OS.
let frVoice: SpeechSynthesisVoice | null = null

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  frVoice =
    voices.find((v) => v.lang === 'fr-CA') ??
    voices.find((v) => v.lang === 'fr-FR') ??
    voices.find((v) => v.lang.startsWith('fr')) ??
    null
}

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export function speak(text: string, rate = 0.85) {
  if (!ttsSupported()) return
  if (!frVoice) pickVoice()
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = frVoice?.lang ?? 'fr-FR'
  if (frVoice) u.voice = frVoice
  u.rate = rate
  window.speechSynthesis.speak(u)
}

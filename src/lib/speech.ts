'use client'

// Speaking French in the browser.
//
// 1. Stored recordings (preferred): every phrase in the curriculum has an MP3 served by /api/audio/[key]
//    (see docs/AUDIO.md). They sound the same on every device.
// 2. Browser text-to-speech (fallback): used only when a clip is missing or cannot be played. Quality
//    depends on the student's browser and OS.
//
// Mobile notes (Android Chrome, iOS Safari):
// - audio must start from a tap; auto-play on page load is blocked until the first tap.
// - one shared <audio> element is "unlocked" by the first tap and reused, because iOS only lets an
//   element play programmatically once it has been started from a gesture.
// - cancel() immediately followed by speak() often mutes browser TTS, so only cancel when needed.
// - browser voices load asynchronously, so we re-pick on `voiceschanged`.
// - an utterance must stay referenced until it ends or Chrome may garbage-collect it mid-speech.
import { audioKey } from '@/lib/audio-key'

let frVoice: SpeechSynthesisVoice | null = null
let current: SpeechSynthesisUtterance | null = null
let unlocked = false
let player: HTMLAudioElement | null = null
export interface SpeakOptions {
  /** Called when sound actually starts (not merely when the tap happened). */
  onStart?: () => void
  /** Called when the recording finishes, or could not be played at all. */
  onEnd?: () => void
}

let playing: { text: string; rate: number; fellBack: boolean; opts?: SpeakOptions } | null = null

// An empty WAV, played silently on the first tap to unlock the shared audio element.
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='

// iOS (incl. iPadOS reporting as Mac) rejects speech that does not start synchronously inside a tap.
const isIOS = () =>
  typeof navigator !== 'undefined' &&
  (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  const french = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('fr'))
  // Prefer on-device voices (they work offline and start faster), then Canadian, then France.
  const rank = (v: SpeechSynthesisVoice) =>
    (v.localService ? 0 : 10) + (v.lang.replace('_', '-') === 'fr-CA' ? 0 : v.lang.replace('_', '-') === 'fr-FR' ? 1 : 2)
  frVoice = french.sort((a, b) => rank(a) - rank(b))[0] ?? null
}

function getPlayer(): HTMLAudioElement {
  if (!player) {
    player = new Audio()
    player.preload = 'auto'
    // A 404 (no clip) or undecodable file lands here: fall back to the browser voice.
    player.addEventListener('error', () => fallBack())
    player.addEventListener('playing', () => playing?.opts?.onStart?.())
    player.addEventListener('ended', () => {
      const done = playing?.opts?.onEnd
      playing = null
      done?.()
    })
  }
  return player
}

function fallBack() {
  if (!playing || playing.fellBack) return
  playing.fellBack = true
  speakWithBrowser(playing.text, playing.rate, playing.opts)
}

if (typeof window !== 'undefined') {
  if (ttsSupported()) {
    pickVoice()
    window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice)
  }
  let primed = false
  // Browsers only allow audio after a user gesture. Keep trying on each kind of tap until one is accepted
  // (iOS does not count a bare pointerdown, but does count touchend / click).
  const unlock = () => {
    if (unlocked) return
    if (!primed && ttsSupported()) {
      // iOS Safari only starts the speech engine from a gesture: prime it with a silent utterance.
      primed = true
      const primer = new SpeechSynthesisUtterance(' ')
      primer.volume = 0
      window.speechSynthesis.speak(primer)
    }
    const p = getPlayer()
    if (playing) {
      // A real clip is already starting from this same tap; that counts as unlocked.
      unlocked = true
    } else {
      p.muted = true
      p.src = SILENCE
      p.play()
        .then(() => {
          unlocked = true
          if (!playing) p.pause() // do not cut off a clip the student started in the meantime
        })
        .catch(() => undefined)
        .finally(() => {
          p.muted = false
        })
    }
    if (unlocked) for (const e of ['pointerdown', 'touchend', 'click']) window.removeEventListener(e, unlock)
  }
  for (const e of ['pointerdown', 'touchend', 'click']) window.addEventListener(e, unlock)
}

/** True once the student has tapped the page, so auto-play is allowed. */
export const audioUnlocked = () => unlocked

/** Plays the stored recording of `text`; falls back to the browser voice if there is none. */
export function speak(text: string, rate = 0.85, opts?: SpeakOptions) {
  if (typeof window === 'undefined') return
  stopBrowserSpeech()
  const p = getPlayer()
  playing = { text, rate, fellBack: false, opts }
  p.muted = false
  p.src = `/api/audio/${audioKey(text)}`
  const started = p.play()
  started?.catch((err: unknown) => {
    const name = (err as { name?: string })?.name
    // AbortError: another clip replaced this one. NotAllowedError: autoplay blocked, and the browser
    // voice would be blocked too, so stay silent and let the student tap the speaker button.
    if (name === 'AbortError') return
    if (name === 'NotAllowedError') return opts?.onEnd?.()
    fallBack()
  })
}

function stopBrowserSpeech() {
  if (ttsSupported() && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel()
}

function speakWithBrowser(text: string, rate: number, opts?: SpeakOptions) {
  if (!ttsSupported()) return opts?.onEnd?.()
  const synth = window.speechSynthesis
  if (!frVoice) pickVoice()
  // Only cancel if something is actually playing/queued; an unconditional cancel() mutes mobile.
  const interrupted = synth.speaking || synth.pending
  if (interrupted) synth.cancel()
  const needsDelay = interrupted && !isIOS()
  if (synth.paused) synth.resume()

  const u = new SpeechSynthesisUtterance(text)
  u.lang = frVoice?.lang.replace('_', '-') ?? 'fr-FR'
  if (frVoice) u.voice = frVoice
  u.rate = rate
  u.onstart = () => opts?.onStart?.()
  u.onend = u.onerror = () => {
    if (current === u) current = null
    opts?.onEnd?.()
  }
  current = u
  // Start synchronously (iOS needs this inside the tap); only wait after a cancel(), which
  // lets mobile engines reset before the new utterance.
  if (needsDelay) window.setTimeout(() => synth.speak(u), 80)
  else synth.speak(u)
}

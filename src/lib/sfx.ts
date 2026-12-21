// Short game sounds made with the Web Audio API: no files to load, and each is a fraction of a second.
// Sound can be switched off; the choice is remembered on this device.

const KEY = 'sfx-muted'
let ctx: AudioContext | null = null

export function sfxMuted(): boolean {
  try {
    return window.localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function setSfxMuted(muted: boolean) {
  try {
    window.localStorage.setItem(KEY, muted ? '1' : '0')
  } catch {
    // Private windows may refuse storage; the setting then lasts only for this page.
  }
}

function tone(freq: number, start: number, length: number, type: OscillatorType = 'sine', volume = 0.12) {
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0, ctx.currentTime + start)
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start(ctx.currentTime + start)
  osc.stop(ctx.currentTime + start + length + 0.05)
}

function ready(): boolean {
  if (typeof window === 'undefined' || sfxMuted()) return false
  try {
    ctx = ctx ?? new (window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    if (ctx.state === 'suspended') void ctx.resume()
    return true
  } catch {
    return false
  }
}

const buzz = (ms: number) => {
  try {
    if (!sfxMuted()) navigator.vibrate?.(ms)
  } catch {
    // Not every device can vibrate.
  }
}

export const sfx = {
  right(combo = 0) {
    if (!ready()) return
    const up = Math.min(combo, 5) * 40
    tone(660 + up, 0, 0.12)
    tone(880 + up, 0.09, 0.18)
    buzz(15)
  },
  wrong() {
    if (!ready()) return
    tone(220, 0, 0.18, 'triangle', 0.14)
    tone(165, 0.12, 0.24, 'triangle', 0.14)
    buzz(40)
  },
  levelUp() {
    if (!ready()) return
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, 'triangle', 0.14))
    buzz(60)
  },
  done() {
    if (!ready()) return
    ;[523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, 'triangle', 0.13))
    buzz(80)
  },
}

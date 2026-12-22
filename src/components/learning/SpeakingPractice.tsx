'use client'

import { useEffect, useRef, useState } from 'react'
import { FeedbackView } from '@/components/learning/FeedbackView'
import { Button, Card } from '@/components/ui/primitives'
import type { SpeakingFeedback } from '@/domain/feedback'
import { recordingToWav } from '@/lib/audio-wav'

const MAX_SECONDS = 90

type Phase = 'idle' | 'recording' | 'recorded' | 'sending'

/** Record your answer in the browser, listen back, and send it for feedback. */
export function SpeakingPractice({ promptId, min, max }: { promptId: string; min: number; max: number }) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [url, setUrl] = useState<string | null>(null)
  const [result, setResult] = useState<SpeakingFeedback | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const chunks = useRef<Blob[]>([])
  const blob = useRef<Blob | null>(null)
  const startedAt = useRef(0)
  const stream = useRef<MediaStream | null>(null)

  // While recording, the clock ticks and the recording stops itself at the limit.
  useEffect(() => {
    if (phase !== 'recording') return
    const id = window.setInterval(() => {
      const s = Math.round((Date.now() - startedAt.current) / 1000)
      setElapsed(s)
      if (s >= MAX_SECONDS) recorder.current?.stop()
    }, 250)
    return () => window.clearInterval(id)
  }, [phase])

  useEffect(() => () => stream.current?.getTracks().forEach((t) => t.stop()), [])

  async function start() {
    setError(null)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('This browser cannot record audio. Try Chrome, Edge, Safari or Firefox.')
      return
    }
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.current = media
      const rec = new MediaRecorder(media)
      chunks.current = []
      rec.ondataavailable = (e) => e.data.size && chunks.current.push(e.data)
      rec.onstop = () => {
        media.getTracks().forEach((t) => t.stop())
        const b = new Blob(chunks.current, { type: rec.mimeType || 'audio/webm' })
        blob.current = b
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old)
          return URL.createObjectURL(b)
        })
        setElapsed(Math.round((Date.now() - startedAt.current) / 1000))
        setPhase('recorded')
      }
      recorder.current = rec
      startedAt.current = Date.now()
      setElapsed(0)
      rec.start()
      setPhase('recording')
    } catch {
      setError('We could not use your microphone. Allow microphone access for this site, then try again.')
    }
  }

  async function send() {
    if (!blob.current) return
    setPhase('sending')
    setError(null)
    try {
      const { wav, seconds } = await recordingToWav(blob.current)
      const res = await fetch(`/api/speaking?promptId=${encodeURIComponent(promptId)}&seconds=${seconds}`, { method: 'POST', headers: { 'content-type': 'audio/wav' }, body: wav })
      const data = (await res.json()) as { feedback?: SpeakingFeedback; error?: string }
      if (!res.ok || !data.feedback) throw new Error(data.error ?? 'Something went wrong.')
      setResult(data.feedback)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
      setError((e as Error).message)
      setPhase('recorded')
    }
  }

  function again() {
    setResult(null)
    setPhase('idle')
    setElapsed(0)
    blob.current = null
    if (url) URL.revokeObjectURL(url)
    setUrl(null)
  }

  if (result) {
    return (
      <div>
        <FeedbackView feedback={result} original="" kind="speaking" />
        <div className="mt-6"><Button onClick={again}>Try again</Button></div>
      </div>
    )
  }

  const clock = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`
  return (
    <div>
      <Card className="text-center">
        <p className="font-chunk text-6xl tabular-nums text-ink">{clock}</p>
        <p className="mt-1 text-ink-3">Aim for {min} to {max} seconds</p>
        <div className="mt-6 flex flex-col items-center gap-4">
          {phase === 'recording' ? (
            <button type="button" onClick={() => recorder.current?.stop()} className="flex size-24 items-center justify-center rounded-full bg-danger text-white hover:brightness-110 active:scale-95" aria-label="Stop recording">
              <span className="size-8 rounded-md bg-white" />
            </button>
          ) : (
            <button type="button" onClick={start} disabled={phase === 'sending'} className="flex size-24 items-center justify-center rounded-full bg-accent text-accent-ink hover:bg-accent-deep active:scale-95 disabled:opacity-50" aria-label={phase === 'recorded' ? 'Record again' : 'Start recording'}>
              <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
            </button>
          )}
          <p className="text-ink-2" role="status">
            {phase === 'idle' && 'Press the microphone and start speaking.'}
            {phase === 'recording' && 'Recording… press the square when you are done.'}
            {phase === 'recorded' && 'Listen to your answer, then get feedback, or record it again.'}
            {phase === 'sending' && 'Your teacher is listening… this takes about fifteen seconds.'}
          </p>
        </div>
        {url && phase !== 'recording' && <audio controls src={url} className="mx-auto mt-5 w-full max-w-md" />}
      </Card>
      {error && <p role="alert" className="mt-4 text-danger">{error}</p>}
      <div className="mt-5">
        <Button onClick={send} disabled={phase !== 'recorded' || elapsed < 5}>{phase === 'sending' ? 'Sending…' : 'Get feedback'}</Button>
        {phase === 'recorded' && elapsed < 5 && <p className="mt-2 text-sm text-warn">That was very short. Record at least five seconds.</p>}
      </div>
      <Card className="mt-6 text-sm text-ink-3">Your recording is turned into text and assessed by an AI, then deleted: only the text and feedback are kept. The AI can mishear, and its level estimate is a guide, not a TCF or NCLC result.</Card>
    </div>
  )
}

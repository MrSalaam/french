'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'

export function useSettingsForm() {
  const router = useRouter()
  const [status, setStatus] = useState<{ kind: 'idle' | 'saved' | 'error'; message?: string }>({ kind: 'idle' })
  const [pending, setPending] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPending(true)
    const f = new FormData(e.currentTarget)
    const body = {
      dailyGoalMinutes: Number(f.get('dailyGoalMinutes')),
      newWordsPerDay: Number(f.get('newWordsPerDay')),
      masteryThreshold: Number(f.get('masteryThreshold')),
      targetNclc: Number(f.get('targetNclc')),
      examDate: (f.get('examDate') as string) || null,
    }
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setStatus({ kind: 'error', message: data?.error ?? 'Could not save your settings.' })
        return
      }
      setStatus({ kind: 'saved' })
      router.refresh()
    } catch {
      setStatus({ kind: 'error', message: 'Network error. Try again.' })
    } finally {
      setPending(false)
    }
  }

  return { submit, status, pending }
}

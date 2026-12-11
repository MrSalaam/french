'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'

/** Submits a JSON form to an auth endpoint and, on success, moves to the dashboard. */
export function useAuthForm(endpoint: '/api/auth/login' | '/api/auth/register') {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setPending(true)
    const body = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null
        setError(data?.error ?? 'Something went wrong. Please try again.')
        return
      }
      router.replace('/dashboard')
      router.refresh()
    } catch {
      setError('Network error. Check your connection and try again.')
    } finally {
      setPending(false)
    }
  }

  return { submit, error, pending }
}

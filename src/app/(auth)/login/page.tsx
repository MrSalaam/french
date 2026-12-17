import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/AuthForm'

export const metadata: Metadata = { title: 'Log in' }

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Welcome back</h1>
      <p className="mb-6 mt-1 text-ink-2">Log in to pick up where you left off.</p>
      <AuthForm mode="login" />
    </>
  )
}

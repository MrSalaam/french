import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/AuthForm'

export const metadata: Metadata = { title: 'Create account' }

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Start learning French</h1>
      <p className="mb-6 mt-1 text-ink-2">Create your account. It takes a minute.</p>
      <AuthForm mode="register" />
    </>
  )
}

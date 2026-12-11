import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/AuthForm'

export const metadata: Metadata = { title: 'Create account' }

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-6 text-xl font-semibold">Start learning French</h1>
      <AuthForm mode="register" />
    </>
  )
}

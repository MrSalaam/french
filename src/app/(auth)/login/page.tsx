import type { Metadata } from 'next'
import { AuthForm } from '@/components/auth/AuthForm'

export const metadata: Metadata = { title: 'Log in' }

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-6 text-xl font-semibold">Welcome back</h1>
      <AuthForm mode="login" />
    </>
  )
}

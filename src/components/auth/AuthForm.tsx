'use client'

import Link from 'next/link'
import { useAuthForm } from '@/hooks/useAuthForm'
import { Button } from '@/components/ui/primitives'

const input = 'mt-1.5 min-h-12 w-full rounded-xl border-2 border-line bg-surface px-4 py-2.5 text-lg outline-none focus:border-accent'

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register'
  const { submit, error, pending } = useAuthForm(isRegister ? '/api/auth/register' : '/api/auth/login')

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {isRegister && (
        <label className="block font-medium">
          Your name
          <input name="displayName" autoComplete="name" required className={input} />
        </label>
      )}
      <label className="block font-medium">
        Email
        <input name="email" type="email" autoComplete="email" required className={input} />
      </label>
      <label className="block font-medium">
        Password
        <input name="password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} required className={input} />
        {isRegister && <span className="mt-1.5 block text-sm font-normal text-ink-3">At least 10 characters, with a letter and a number.</span>}
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 text-danger">
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
      </Button>
      <p className="text-center text-ink-2">
        {isRegister ? 'Already registered?' : 'New here?'}{' '}
        <Link href={isRegister ? '/login' : '/register'} className="font-semibold text-accent underline underline-offset-4">
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}

'use client'

import Link from 'next/link'
import { useAuthForm } from '@/hooks/useAuthForm'
import { Button } from '@/components/ui/primitives'

const input = 'mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-base outline-none focus:border-accent'

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register'
  const { submit, error, pending } = useAuthForm(isRegister ? '/api/auth/register' : '/api/auth/login')

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      {isRegister && (
        <label className="block text-sm font-medium">
          Your name
          <input name="displayName" autoComplete="name" required className={input} />
        </label>
      )}
      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" autoComplete="email" required className={input} />
      </label>
      <label className="block text-sm font-medium">
        Password
        <input name="password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} required className={input} />
        {isRegister && <span className="mt-1 block text-xs font-normal text-ink-3">At least 10 characters, with a letter and a number.</span>}
      </label>
      {error && (
        <p role="alert" className="rounded-lg bg-warn-soft px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
      </Button>
      <p className="text-center text-sm text-ink-2">
        {isRegister ? 'Already registered?' : 'New here?'}{' '}
        <Link href={isRegister ? '/login' : '/register'} className="font-medium text-accent underline underline-offset-2">
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}

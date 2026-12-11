import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth/session'

export default async function AuthLayout({ children }: LayoutProps<'/'>) {
  if (await getCurrentUser()) redirect('/dashboard')
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-12">
      <p className="font-display text-2xl font-semibold">École</p>
      <p className="mb-8 text-sm text-ink-2">French from A1 to B2, built toward the TCF Canada.</p>
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">{children}</div>
    </main>
  )
}

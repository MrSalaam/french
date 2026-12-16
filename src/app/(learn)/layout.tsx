import { LearnHeader } from '@/components/layout/LearnHeader'
import { requireUser } from '@/lib/auth/session'

// The learning experience: a focused, sidebar-free layout. The dashboard and settings live in the
// separate (app) area with their own navigation.
export default async function LearnLayout({ children }: LayoutProps<'/'>) {
  const user = await requireUser()
  return (
    <div className="min-h-screen">
      <LearnHeader name={user.profile?.displayName ?? user.email} />
      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">{children}</main>
    </div>
  )
}

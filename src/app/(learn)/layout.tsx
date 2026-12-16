import { LearnHeader } from '@/components/layout/LearnHeader'
import { requireUser } from '@/lib/auth/session'

// The learning experience: a focused, sidebar-free layout on Seyès paper, with a red margin rule on larger screens.
// The dashboard and settings live in the separate (app) area with their own navigation.
export default async function LearnLayout({ children }: LayoutProps<'/'>) {
  const user = await requireUser()
  return (
    <div className="paper min-h-screen pb-24 sm:pb-0">
      <LearnHeader name={user.profile?.displayName ?? user.email} />
      <main className="relative mx-auto w-full max-w-4xl px-4 py-8 sm:px-8 sm:py-12 sm:before:absolute sm:before:inset-y-0 sm:before:left-3 sm:before:w-px sm:before:bg-[var(--margin-red)] sm:before:content-['']">
        {children}
      </main>
    </div>
  )
}

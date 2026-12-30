import { AreaShell, LearnHeader } from '@/components/layout/LearnHeader'
import { requireUser } from '@/lib/auth/session'

// The learning experience: a navigation rail on a computer, a top bar and tab bar on a phone, and one calm column of content.
// The pages of the area you are in (practice tools, course pages) sit in a list beside the page on a computer, or a row above it on a phone, so nothing is more than a tap away.
export default async function LearnLayout({ children }: LayoutProps<'/'>) {
  const user = await requireUser()
  return (
    <div className="min-h-screen pb-24 lg:pb-0 lg:pl-64">
      <LearnHeader name={user.profile?.displayName ?? user.email} />
      <main className="mx-auto w-full max-w-6xl px-4 pb-10 pt-2 sm:px-8">
        <AreaShell>{children}</AreaShell>
      </main>
    </div>
  )
}

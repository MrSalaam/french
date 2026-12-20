import { AreaNav, LearnHeader } from '@/components/layout/LearnHeader'
import { requireUser } from '@/lib/auth/session'

// The learning experience: a navigation rail on a computer, a top bar and tab bar on a phone, and one calm column of content.
// The area buttons (practice tools, course pages) stay pinned above the page so nothing is more than a tap away.
export default async function LearnLayout({ children }: LayoutProps<'/'>) {
  const user = await requireUser()
  return (
    <div className="min-h-screen pb-24 lg:pb-0 lg:pl-64">
      <LearnHeader name={user.profile?.displayName ?? user.email} />
      <main className="mx-auto w-full max-w-5xl px-4 pb-10 pt-2 sm:px-8">
        <AreaNav />
        <div className="rise pt-4">{children}</div>
      </main>
    </div>
  )
}

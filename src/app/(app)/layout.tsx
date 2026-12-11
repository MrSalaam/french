import { Sidebar } from '@/components/layout/Sidebar'
import { requireUser } from '@/lib/auth/session'

export default async function AppLayout({ children }: LayoutProps<'/'>) {
  const user = await requireUser()
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Sidebar name={user.profile?.displayName ?? user.email} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-10">{children}</main>
    </div>
  )
}

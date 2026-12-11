import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/primitives'
import { SettingsForm } from '@/components/layout/SettingsForm'
import { requireUser } from '@/lib/auth/session'
import { settingsService } from '@/services/settings.service'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const user = await requireUser()
  const values = await settingsService.get(user.id)
  return (
    <>
      <PageHeader title="Settings" subtitle="Your study goal, mastery requirement and exam target." />
      <SettingsForm values={values} />
    </>
  )
}

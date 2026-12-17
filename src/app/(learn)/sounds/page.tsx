import { SoundTrainer } from '@/components/learning/SoundTrainer'
import { PageHeader } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { SOUND_GROUPS } from '../../../../content/sounds'

export const metadata = { title: 'Sounds' }

export default async function SoundsPage() {
  await requireUser()
  return (
    <>
      <PageHeader title="Sounds" subtitle="The French sounds English speakers find hardest to hear. Read how each one is made, then test your ear." />
      <SoundTrainer groups={SOUND_GROUPS} />
    </>
  )
}

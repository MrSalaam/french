import type { Metadata } from 'next'
import { Card, PageHeader } from '@/components/ui/primitives'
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
      <Card className="mt-6">
        <h2 className="text-lg font-semibold">Credits</h2>
        <p className="mt-2 text-sm text-ink-2">
          Lesson audio is generated with the open-source Piper text-to-speech engine and the{' '}
          <span className="font-medium">fr_FR-siwis-medium</span> voice, licensed CC BY 4.0. The voice was trained on the{' '}
          <a className="underline" href="https://datashare.is.ed.ac.uk/handle/10283/2353" target="_blank" rel="noreferrer">
            SIWIS French speech synthesis database
          </a>{' '}
          (University of Edinburgh) and fine-tuned from a model built on the{' '}
          <a className="underline" href="https://www.openslr.org/109/" target="_blank" rel="noreferrer">
            Hi-Fi TTS
          </a>{' '}
          corpus (CC BY 4.0). Audio is synthetic and is not a recording of a real exam.
        </p>
      </Card>
    </>
  )
}

import { notFound } from 'next/navigation'
import { LabRunner } from '@/components/learning/LabRunner'
import { BackLink } from '@/components/ui/primitives'
import { MOCK_SET_SIZE } from '@/domain/lab'
import { requireUser } from '@/lib/auth/session'

export default async function MockRunPage(props: PageProps<'/mock/[skill]'>) {
  await requireUser()
  const { skill } = await props.params
  if (skill !== 'listening' && skill !== 'reading') notFound()
  return (
    <div className="mx-auto max-w-2xl">
      <BackLink href="/mock">All mock exams</BackLink>
      <h1 className="font-chunk mt-4 text-4xl sm:text-5xl">{skill === 'listening' ? 'Listening' : 'Reading'} mock exam</h1>
      <p className="mt-2 text-ink-2">{MOCK_SET_SIZE} questions, {skill === 'listening' ? '35' : '60'} minutes, in exam conditions.</p>
      <div className="mt-6">
        <LabRunner skill={skill} history={[]} mock />
      </div>
    </div>
  )
}

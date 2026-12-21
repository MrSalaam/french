import { DailySession } from '@/components/learning/DailySession'
import { requireUser } from '@/lib/auth/session'

export const metadata = { title: 'Today’s session' }

export default async function SessionPage() {
  await requireUser()
  return <DailySession />
}

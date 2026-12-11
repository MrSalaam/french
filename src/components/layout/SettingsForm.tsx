'use client'

import { Button } from '@/components/ui/primitives'
import { useSettingsForm } from '@/hooks/useSettingsForm'

interface Values {
  dailyGoalMinutes: number
  newWordsPerDay: number
  masteryThreshold: number
  targetNclc: number
  examDate: string | null
}

const field = 'mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-base'

export function SettingsForm({ values }: { values: Values }) {
  const { submit, status, pending } = useSettingsForm()
  return (
    <form onSubmit={submit} className="grid max-w-xl gap-5">
      <label className="text-sm font-medium">
        Daily study goal (minutes)
        <input name="dailyGoalMinutes" type="number" min={10} max={480} defaultValue={values.dailyGoalMinutes} className={field} />
      </label>
      <label className="text-sm font-medium">
        New words per day
        <input name="newWordsPerDay" type="number" min={0} max={50} defaultValue={values.newWordsPerDay} className={field} />
      </label>
      <label className="text-sm font-medium">
        Mastery threshold (%)
        <input name="masteryThreshold" type="number" min={50} max={100} defaultValue={values.masteryThreshold} className={field} />
        <span className="mt-1 block text-xs font-normal text-ink-3">Score needed in a lesson before the next one unlocks.</span>
      </label>
      <label className="text-sm font-medium">
        Target NCLC level
        <input name="targetNclc" type="number" min={4} max={10} defaultValue={values.targetNclc} className={field} />
      </label>
      <label className="text-sm font-medium">
        Exam date (optional)
        <input name="examDate" type="date" defaultValue={values.examDate ?? ''} className={field} />
      </label>
      <div className="flex items-center gap-4">
        <Button type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save settings'}</Button>
        <p role="status" className={`text-sm ${status.kind === 'error' ? 'text-danger' : 'text-ok'}`}>
          {status.kind === 'saved' ? 'Saved.' : status.message}
        </p>
      </div>
    </form>
  )
}

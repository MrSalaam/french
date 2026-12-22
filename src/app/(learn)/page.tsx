import type { Metadata } from 'next'
import Link from 'next/link'
import { ProgressBar, ProgressRing } from '@/components/ui/primitives'
import { requireUser } from '@/lib/auth/session'
import { getDashboard } from '@/services/dashboard.service'
import { vocabularyService } from '@/services/vocabulary.service'
import { xpService } from '@/services/xp.service'

export const metadata: Metadata = { title: 'Learn' }

const minutes = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`)

// Quick ways in, in the public pages' flat caption colours: white, sun, brand blue, sky.
const shortcuts = [
  { href: '/cards', label: 'Flashcards', text: 'Timed word cards', tone: 'bg-surface text-ink border border-line', sub: 'text-ink-3' },
  { href: '/daily', label: 'Daily challenge', text: 'Five questions, one try', tone: 'bg-sun text-sun-ink', sub: 'text-sun-ink/80' },
  { href: '/match', label: 'Match', text: 'Pair words against the clock', tone: 'bg-brand text-white', sub: 'text-white/80' },
  { href: '/dictionary', label: 'Dictionary', text: 'Any word, any form', tone: 'bg-sky text-sky-ink', sub: 'text-sky-ink/80' },
]

const Flame = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M12 2c1 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-1.7.7-3 1.6-4C9.5 9.6 11 9 11 6.5 11 4.8 11.4 3.4 12 2Zm0 18a2.6 2.6 0 0 0 2.6-2.6c0-1.6-1.2-2.4-2.6-4-1.4 1.6-2.6 2.4-2.6 4A2.6 2.6 0 0 0 12 20Z" />
  </svg>
)

/** The front door: a greeting, today's session as the one big action, then level, quests, streak and your next lesson. */
export default async function LearnHome() {
  const user = await requireUser()
  const [d, words, xp] = await Promise.all([getDashboard(user.id), vocabularyService.overview(user.id), xpService.summary(user.id)])
  const firstVisit = d.totalMinutes === 0 && d.lessonsCompleted === 0
  const goalPercent = d.dailyGoalMinutes > 0 ? Math.min(100, Math.round((d.todayMinutes / d.dailyGoalMinutes) * 100)) : 0
  const cta = d.next?.kind === 'exam' ? 'Start stage exam' : d.next?.kind === 'assessment' ? 'Start assessment' : firstVisit ? 'Begin the course' : 'Continue'
  const today = new Date().toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' })
  const studiedToday = d.week.find((w) => w.today)?.studied ?? false
  const questsDone = xp.quests.filter((q) => q.done).length

  return (
    <div>
      <p lang="fr" className="text-base font-semibold !text-ink-3 first-letter:uppercase">{today}</p>
      <h1 className="font-chunk mt-1 text-4xl sm:text-6xl">Bonjour, {d.displayName || 'étudiant'}.</h1>
      <p className="mt-3 max-w-xl text-lg text-ink-3">
        Stage {d.currentStage}, heading for NCLC {d.targetNclc}
        {d.daysToExam !== null ? `. ${Math.max(d.daysToExam, 0)} days until your exam.` : '.'}
      </p>

      <section aria-label="Today's session" className="relative mt-8 overflow-hidden rounded-3xl bg-brand p-6 sm:p-10">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="min-w-0 max-w-xl">
            <span className="inline-flex rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-ink">{studiedToday ? 'Keep it going' : 'Today’s session'}</span>
            <h2 className="font-chunk mt-4 text-3xl !text-white sm:text-5xl">{studiedToday ? 'Another round?' : 'Five minutes. Let’s go.'}</h2>
            <p className="mt-3 text-lg text-white/85">
              Word cards, questions, listening and dictation in one run. Earn XP, keep a combo going and finish your daily quests.
            </p>
            <Link href="/session" className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-base font-semibold text-[#002fa6] hover:bg-white/90 dark:text-neutral-900">
              Start today’s session
            </Link>
          </div>
          <div className="hidden flex-col items-end gap-6 lg:flex">
            <ProgressRing value={xp.level.percent} label={`Level ${xp.level.level} progress`} size={140} track="rgba(255,255,255,0.2)" bar="#ffc800">
              <span className="text-xs text-white/80">Level</span>
              <span className="font-chunk text-4xl text-white tabular-nums">{xp.level.level}</span>
            </ProgressRing>
            <div className="sticker flex w-60 -rotate-2 items-center gap-3 rounded-2xl bg-sun p-3 text-sun-ink">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#333] text-sun"><Flame /></span>
              <div className="min-w-0">
                <p className="text-base font-semibold">{d.streak > 0 ? `${d.streak}-day streak` : 'Start a streak'}</p>
                <p className="truncate text-sm">{studiedToday ? 'Done for today' : 'Practise today to keep it'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">Level {xp.level.level}</h2>
            <p className="text-sm text-ink-3 tabular-nums">{xp.level.into} of {xp.level.span} XP</p>
          </div>
          <div className="mt-3"><ProgressBar value={xp.level.percent} label={`Progress to level ${xp.level.level + 1}`} /></div>
          <p className="mt-3 text-ink-3"><span className="font-semibold text-ink tabular-nums">{xp.todayXp}</span> XP today · <span className="font-semibold text-ink tabular-nums">{xp.weekXp}</span> this week</p>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">Daily quests</h2>
            <p className="text-sm text-ink-3">{questsDone} of {xp.quests.length}</p>
          </div>
          <ul className="mt-3 space-y-2.5">
            {xp.quests.map((q) => (
              <li key={q.id} className="flex items-center gap-3">
                <span aria-hidden="true" className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${q.done ? 'bg-ok text-white' : 'border-2 border-line-strong text-transparent'}`}>✓</span>
                <span className={`min-w-0 flex-1 text-[0.95rem] ${q.done ? 'text-ink-3 line-through' : 'text-ink'}`}>{q.title}</span>
                <span className="shrink-0 text-xs font-semibold text-ink-3 tabular-nums">{q.done ? `+${q.bonus} XP` : `${q.count}/${q.target}`}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="This week" className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">This week</h2>
            <p className="text-sm text-ink-3">{d.streak > 0 ? `${d.streak} ${d.streak === 1 ? 'day' : 'days'} in a row` : 'Start a streak'}</p>
          </div>
          <ol className="mt-3 grid grid-cols-7 gap-1.5">
            {d.week.map((day, i) => (
              <li key={i} className="flex flex-col items-center gap-1">
                <span
                  className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold ${
                    day.studied ? 'bg-sun text-sun-ink' : day.today ? 'border-2 border-dashed border-accent text-accent' : 'bg-surface-2 text-ink-3'
                  }`}
                  aria-label={`${day.label}: ${day.studied ? 'studied' : day.today ? 'today, not yet' : 'no study'}`}
                >
                  {day.studied ? '✓' : ''}
                </span>
                <span aria-hidden="true" className={`text-xs ${day.today ? 'font-semibold text-ink' : 'text-ink-3'}`}>{day.label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-ink-3">{minutes(d.todayMinutes)} of {minutes(d.dailyGoalMinutes)} today ({goalPercent}%)</p>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {d.next && (
          <Link href={d.next.href} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 hover:bg-surface-2 sm:p-6">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-accent">{firstVisit ? 'Start here' : 'Next lesson'}</p>
              <h2 className="mt-0.5 truncate text-xl font-semibold">{d.next.title}</h2>
              <p className="text-ink-3">Stage {d.next.stageCode} · {d.next.moduleTitle} · about {d.next.minutes} min</p>
            </div>
            <span className="inline-flex h-11 shrink-0 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink">{cta}</span>
          </Link>
        )}
        <Link href={xp.weakWords > 0 ? '/cards?source=weak' : '/vocabulary'} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 hover:bg-surface-2 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Your words</h2>
            <p className="text-ink-3">
              <span className="font-semibold text-ink tabular-nums">{words.learned + xp.wordsKnown}</span> known
              {xp.weakWords > 0 ? ` · ${xp.weakWords} to practise` : ` · ${words.inNextSession} cards ready`}
            </p>
          </div>
          <span className="font-chunk flex size-14 shrink-0 items-center justify-center rounded-full bg-sun text-2xl text-sun-ink tabular-nums">{xp.weakWords > 0 ? xp.weakWords : words.inNextSession}</span>
        </Link>
      </div>

      <h2 className="font-chunk mt-12 text-3xl">Quick practice</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {shortcuts.map((s) => (
          <Link key={s.href} href={s.href} className={`flex min-h-36 flex-col justify-end rounded-2xl p-5 transition-transform hover:-translate-y-0.5 ${s.tone}`}>
            <span className="text-xl font-semibold">{s.label}</span>
            <span className={`text-sm ${s.sub}`}>{s.text}</span>
          </Link>
        ))}
      </div>

      {firstVisit && (
        <p className="mt-8 text-ink-3">
          Already know some French?{' '}
          <Link href="/placement" className="font-semibold text-accent underline underline-offset-4">
            Take the placement test
          </Link>{' '}
          to start in the right place.
        </p>
      )}
    </div>
  )
}

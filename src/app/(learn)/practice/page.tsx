import Link from 'next/link'
import type { ReactNode } from 'react'
import { PageHeader } from '@/components/ui/primitives'
import { VERBS } from '@/domain/verbs'
import { requireUser } from '@/lib/auth/session'
import { CANADA_THEMES } from '../../../../content/canada'
import { vocabularyService } from '@/services/vocabulary.service'

export const metadata = { title: 'Practice' }

// The public pages' flat caption colours, in turn: white, sun, brand blue, sky.
const TONES = [
  { card: 'border border-line bg-surface text-ink', icon: 'bg-accent text-accent-ink', meta: 'text-accent', body: 'text-ink-3' },
  { card: 'bg-sun text-sun-ink', icon: 'bg-[#333] text-white', meta: 'text-sun-ink', body: 'text-sun-ink/80' },
  { card: 'bg-brand text-white', icon: 'bg-white text-[#002fa6]', meta: 'text-sun', body: 'text-white/80' },
  { card: 'bg-sky text-sky-ink', icon: 'bg-[#333] text-white', meta: 'text-sky-ink', body: 'text-sky-ink/80' },
]

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

export default async function PracticePage() {
  const user = await requireUser()
  const words = await vocabularyService.overview(user.id)

  const tools = [
    {
      href: '/listening',
      title: 'Listening lab',
      text: 'Hear a short recording, then answer in French, the way the TCF asks.',
      meta: '10 questions, about 9 minutes',
      icon: icon(<><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></>),
    },
    {
      href: '/reading',
      title: 'Reading lab',
      text: 'Read a short text, then answer a multiple-choice question, from A1 up to B2.',
      meta: '10 questions, about 15 minutes',
      icon: icon(<><path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" /><path d="M8 8h6M8 12h6" /></>),
    },
    {
      href: '/vocabulary',
      title: 'Vocabulary',
      text: 'Flashcards that come back just before you would forget them, plus a searchable word bank.',
      meta: words.inNextSession > 0 ? `${words.inNextSession} cards ready now` : 'You are all caught up',
      icon: icon(<><rect x="3" y="6" width="14" height="12" rx="2" /><path d="M7 3h12a2 2 0 0 1 2 2v10" /></>),
    },
    {
      href: '/conjugation',
      title: 'Conjugation',
      text: 'Practise verb forms in eight tenses and moods, or look up the full table for any verb.',
      meta: `${VERBS.length} verbs, including reflexive and irregular`,
      icon: icon(<><path d="M4 6h7M4 12h7M4 18h7" /><path d="m14 7 3 3 4-5M14 13l3 3 4-5" /></>),
    },
    {
      href: '/dictation',
      title: 'Dictation',
      text: 'Listen to a phrase from your lessons and type what you hear.',
      meta: 'Eight phrases a round',
      icon: icon(<><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
    },
    {
      href: '/sounds',
      title: 'Sounds',
      text: 'How to make the sounds English speakers struggle with, and a quiz to train your ear.',
      meta: 'u and ou, é and è, nasal vowels and more',
      icon: icon(<><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2" /></>),
    },
    {
      href: '/cards',
      title: 'Flashcards',
      text: 'Timed cards from the words you have unlocked: French to English, English to French, or mixed.',
      meta: 'Choose 5, 10 or 20 seconds a card',
      icon: icon(<><rect x="3" y="6" width="14" height="12" rx="2" /><path d="M7 3h12a2 2 0 0 1 2 2v10" /></>),
    },
    {
      href: '/mock',
      title: 'Mock exams',
      text: 'Full TCF-style listening and reading papers: 39 questions, the real time limit, a level estimate and a breakdown.',
      meta: '35 and 60 minutes',
      icon: icon(<><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 3h6" /></>),
    },
    {
      href: '/speaking',
      title: 'Speaking',
      text: 'Record your answer to a TCF-style task and get feedback from an AI teacher.',
      meta: 'Eight tasks, A2 to B2',
      icon: icon(<><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
    },
    {
      href: '/writing',
      title: 'Writing',
      text: 'Write messages, emails and opinions. Get corrections, a better version and next steps.',
      meta: 'Ten tasks, A2 to B2',
      icon: icon(<><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>),
    },
    {
      href: '/daily',
      title: 'Daily challenge',
      text: 'Five questions, the same for everyone today. One try, then share your result.',
      meta: 'New every day',
      icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
    },
    {
      href: '/match',
      title: 'Match',
      text: 'Pair French words with their English meanings against the clock.',
      meta: 'Three rounds, bonus for a run',
      icon: icon(<><rect x="3" y="4" width="7" height="7" rx="1.5" /><rect x="14" y="13" width="7" height="7" rx="1.5" /><path d="M10 8h4a2 2 0 0 1 2 2v3" /></>),
    },
    {
      href: '/build',
      title: 'Sentence builder',
      text: 'Tap the words in the right order to build the French sentence.',
      meta: 'Eight sentences a round',
      icon: icon(<><path d="M4 7h6M4 12h10M4 17h8" /><path d="m16 15 2 2 4-4" /></>),
    },
    {
      href: '/dictionary',
      title: 'Dictionary',
      text: 'Look up any French word, including verb forms, or search by an English meaning.',
      meta: 'About 85,000 headwords',
      icon: icon(<><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" /><path d="M8 4v13M11 9h5" /></>),
    },
    {
      href: '/canada',
      title: 'Life in Canada',
      text: 'Immigration, work, housing, health and everyday words, with Québec usage and audio.',
      meta: `${CANADA_THEMES.reduce((n, t) => n + t.words.length, 0)} entries in ${CANADA_THEMES.length} situations`,
      icon: icon(<><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></>),
    },
    {
      href: '/grammar',
      title: 'Grammar',
      text: 'Every grammar explanation in the course, searchable in English or French.',
      meta: 'Read any topic at any time',
      icon: icon(<><path d="M4 7h16M4 12h10M4 17h7" /><path d="m16 15 2 2 4-4" /></>),
    },
  ]

  return (
    <>
      <PageHeader title="Practice" subtitle="Practise one skill at a time, beyond the course lessons." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t, i) => {
          const c = TONES[i % TONES.length]
          return (
            <Link key={t.href} href={t.href} className={`group flex flex-col rounded-2xl p-6 transition-transform hover:-translate-y-0.5 ${c.card}`}>
              <span className={`flex size-12 items-center justify-center rounded-full ${c.icon}`}>{t.icon}</span>
              <h2 className="font-chunk mt-5 text-2xl text-current">{t.title}</h2>
              <p className={`mt-1 flex-1 ${c.body}`}>{t.text}</p>
              <p className={`mt-5 text-sm font-semibold ${c.meta}`}>{t.meta}</p>
            </Link>
          )
        })}
      </div>
      <p className="mt-8 text-ink-3">The study planner is still to come.</p>
    </>
  )
}

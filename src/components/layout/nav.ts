export interface NavItem {
  label: string
  href: string
  /** Phase in which the section becomes available. Omitted = live now. */
  phase?: number
}

export const NAV: NavItem[] = [
  { label: 'Back to learning', href: '/' },
  { label: 'Progress', href: '/dashboard' },
  { label: 'Listening', href: '/listening' },
  { label: 'Reading', href: '/reading' },
  { label: 'Speaking', href: '/speaking', phase: 5 },
  { label: 'Writing', href: '/writing', phase: 5 },
  { label: 'Grammar', href: '/grammar' },
  { label: 'Conjugation', href: '/conjugation' },
  { label: 'Dictation', href: '/dictation' },
  { label: 'Sounds', href: '/sounds' },
  { label: 'Life in Canada', href: '/canada' },
  { label: 'Vocabulary', href: '/vocabulary' },
  { label: 'Flashcards', href: '/cards' },
  { label: 'TCF Canada Preparation', href: '/tcf', phase: 6 },
  { label: 'Mock Examinations', href: '/mock', phase: 6 },
  { label: 'Study Planner', href: '/planner', phase: 7 },
  { label: 'Analytics', href: '/analytics', phase: 7 },
  { label: 'AI Tutor', href: '/tutor', phase: 5 },
  { label: 'Settings', href: '/settings' },
]

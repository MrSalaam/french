export interface NavItem {
  label: string
  href: string
  /** Phase in which the section becomes available. Omitted = live now. */
  phase?: number
}

export const NAV: NavItem[] = [
  { label: 'Back to learning', href: '/' },
  { label: 'Progress dashboard', href: '/dashboard' },
  { label: 'Listening', href: '/listening', phase: 4 },
  { label: 'Reading', href: '/reading', phase: 4 },
  { label: 'Speaking', href: '/speaking', phase: 5 },
  { label: 'Writing', href: '/writing', phase: 5 },
  { label: 'Grammar', href: '/grammar', phase: 3 },
  { label: 'Vocabulary', href: '/vocabulary', phase: 3 },
  { label: 'TCF Canada Preparation', href: '/tcf', phase: 6 },
  { label: 'Mock Examinations', href: '/mock', phase: 6 },
  { label: 'Study Planner', href: '/planner', phase: 7 },
  { label: 'Progress & Analytics', href: '/analytics', phase: 7 },
  { label: 'AI Tutor', href: '/tutor', phase: 5 },
  { label: 'Settings', href: '/settings' },
]

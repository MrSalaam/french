const dayKey = (d: Date) => d.toISOString().slice(0, 10)
const monthKey = (d: Date) => d.toISOString().slice(0, 7)

/**
 * Consecutive study days ending today (or yesterday, so the streak is not lost before today's session).
 * Days are UTC calendar days; per-user timezones are a later refinement.
 *
 * With `freezes`, one missed day per calendar month is forgiven when it sits between two study days, so a single
 * bad day does not wipe out weeks of work. The forgiven day does not add to the count.
 */
export function computeStreak(sessionDates: Date[], today = new Date(), freezes = false): number {
  const days = new Set(sessionDates.map(dayKey))
  const cursor = new Date(today)
  if (!days.has(dayKey(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1)
  const frozenMonths = new Set<string>()
  let streak = 0
  for (;;) {
    if (days.has(dayKey(cursor))) {
      streak++
    } else if (freezes && streak > 0) {
      const before = new Date(cursor)
      before.setUTCDate(before.getUTCDate() - 1)
      const month = monthKey(cursor)
      if (days.has(dayKey(before)) && !frozenMonths.has(month)) frozenMonths.add(month)
      else break
    } else break
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }
  return streak
}

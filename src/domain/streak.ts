const dayKey = (d: Date) => d.toISOString().slice(0, 10)

/**
 * Consecutive study days ending today (or yesterday, so the streak is not lost before today's session).
 * Days are UTC calendar days; per-user timezones are a later refinement.
 */
export function computeStreak(sessionDates: Date[], today = new Date()): number {
  const days = new Set(sessionDates.map(dayKey))
  const cursor = new Date(today)
  if (!days.has(dayKey(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1)
  let streak = 0
  while (days.has(dayKey(cursor))) {
    streak++
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }
  return streak
}

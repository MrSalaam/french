/**
 * Fixed-window in-memory limiter. Fine for a single server process (dev / one instance).
 * For multi-instance production, swap the Map for a shared store (Redis) behind the same function.
 */
const hits = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()) {
  const entry = hits.get(key)
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true, retryAfterSec: 0 }
  }
  entry.count++
  if (entry.count > limit) return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) }
  return { ok: true, retryAfterSec: 0 }
}

export function resetRateLimits() {
  hits.clear()
}

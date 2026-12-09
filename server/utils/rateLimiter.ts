const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 5

const requestLog = new Map<string, number[]>()

export function checkContactRateLimit(
  clientKey: string,
  nowMs = Date.now(),
): { allowed: boolean, retryAfterSeconds: number } {
  const cutoff = nowMs - WINDOW_MS
  const existing = requestLog.get(clientKey) ?? []
  const recent = existing.filter(timestamp => timestamp > cutoff)

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldestInWindow = recent[0] ?? nowMs
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + WINDOW_MS - nowMs) / 1000),
    )
    requestLog.set(clientKey, recent)
    return {
      allowed: false,
      retryAfterSeconds,
    }
  }

  recent.push(nowMs)
  requestLog.set(clientKey, recent)

  if (requestLog.size > 500) {
    for (const [key, timestamps] of requestLog.entries()) {
      if (timestamps.every(ts => ts <= cutoff)) {
        requestLog.delete(key)
      }
    }
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
  }
}

export function resetContactRateLimiter() {
  requestLog.clear()
}

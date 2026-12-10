const CONTACT_WINDOW_MS = 10 * 60 * 1000
const CONTACT_MAX_REQUESTS = 5

const ADMIN_LOGIN_WINDOW_MS = 10 * 60 * 1000
const ADMIN_LOGIN_MAX_ATTEMPTS = 8

const contactRequestLog = new Map<string, number[]>()
const adminLoginLog = new Map<string, number[]>()

function checkSlidingWindowRateLimit(
  bucket: Map<string, number[]>,
  clientKey: string,
  windowMs: number,
  maxRequests: number,
  nowMs: number,
): { allowed: boolean, retryAfterSeconds: number } {
  const cutoff = nowMs - windowMs
  const existing = bucket.get(clientKey) ?? []
  const recent = existing.filter(timestamp => timestamp > cutoff)

  if (recent.length >= maxRequests) {
    const oldestInWindow = recent[0] ?? nowMs
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + windowMs - nowMs) / 1000),
    )
    bucket.set(clientKey, recent)
    return {
      allowed: false,
      retryAfterSeconds,
    }
  }

  recent.push(nowMs)
  bucket.set(clientKey, recent)

  if (bucket.size > 500) {
    for (const [key, timestamps] of bucket.entries()) {
      if (timestamps.every(ts => ts <= cutoff)) {
        bucket.delete(key)
      }
    }
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
  }
}

export function checkContactRateLimit(
  clientKey: string,
  nowMs = Date.now(),
): { allowed: boolean, retryAfterSeconds: number } {
  return checkSlidingWindowRateLimit(
    contactRequestLog,
    clientKey,
    CONTACT_WINDOW_MS,
    CONTACT_MAX_REQUESTS,
    nowMs,
  )
}

export function checkAdminLoginRateLimit(
  clientKey: string,
  nowMs = Date.now(),
): { allowed: boolean, retryAfterSeconds: number } {
  return checkSlidingWindowRateLimit(
    adminLoginLog,
    clientKey,
    ADMIN_LOGIN_WINDOW_MS,
    ADMIN_LOGIN_MAX_ATTEMPTS,
    nowMs,
  )
}

export function resetContactRateLimiter() {
  contactRequestLog.clear()
}

export function resetAdminLoginRateLimiter() {
  adminLoginLog.clear()
}

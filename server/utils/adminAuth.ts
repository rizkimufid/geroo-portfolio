import type { H3Event } from 'h3'

export const ADMIN_COOKIE_NAME = 'geroo_admin_session'
export const DEV_FALLBACK_ADMIN_SECRET = 'geroo-dev-admin'
const SESSION_TTL_MS = 24 * 60 * 60 * 1000

const textEncoder = new TextEncoder()

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false
  }
  let diff = 0
  for (let i = 0; i < a.length; i += 1) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0)
  }
  return diff === 0
}

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    textEncoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await globalThis.crypto.subtle.sign(
    'HMAC',
    key,
    textEncoder.encode(message),
  )
  return bytesToHex(new Uint8Array(signature))
}

export function resolveAdminSecret(
  configuredSecret?: string,
  isDev = Boolean(import.meta.dev),
): { secret: string, isDevFallback: boolean } {
  const cleaned = configuredSecret?.trim() ?? ''
  if (cleaned.length > 0) {
    return { secret: cleaned, isDevFallback: false }
  }
  if (isDev) {
    return { secret: DEV_FALLBACK_ADMIN_SECRET, isDevFallback: true }
  }
  return { secret: '', isDevFallback: false }
}

export async function compareSecretConstantTime(
  input: string,
  expected: string,
): Promise<boolean> {
  if (!input || !expected) {
    return false
  }
  const [inputDigest, expectedDigest] = await Promise.all([
    globalThis.crypto.subtle.digest('SHA-256', textEncoder.encode(input)),
    globalThis.crypto.subtle.digest('SHA-256', textEncoder.encode(expected)),
  ])
  return constantTimeEqualBytes(
    new Uint8Array(inputDigest),
    new Uint8Array(expectedDigest),
  )
}

export async function createAdminSessionToken(
  secret: string,
  nowMs = Date.now(),
): Promise<string> {
  const expiresAt = String(nowMs + SESSION_TTL_MS)
  const signature = await hmacSha256Hex(secret, expiresAt)
  return `${expiresAt}.${signature}`
}

export async function verifyAdminSessionToken(
  token: string | undefined,
  secret: string,
  nowMs = Date.now(),
): Promise<boolean> {
  if (!token || !secret) {
    return false
  }
  const [expiresAtStr, signatureHex] = token.split('.')
  if (!expiresAtStr || !signatureHex) {
    return false
  }

  const expiresAt = Number(expiresAtStr)
  if (!Number.isFinite(expiresAt) || expiresAt <= nowMs) {
    return false
  }

  const expectedHex = await hmacSha256Hex(secret, expiresAtStr)
  return constantTimeEqualBytes(
    textEncoder.encode(signatureHex),
    textEncoder.encode(expectedHex),
  )
}

export function getEventAdminSecret(event: H3Event): { secret: string, isDevFallback: boolean } {
  const config = useRuntimeConfig(event)
  return resolveAdminSecret(config.adminSecret)
}

export async function isAdminAuthenticated(
  event: H3Event,
): Promise<{ authenticated: boolean, isDevFallback: boolean }> {
  const { secret, isDevFallback } = getEventAdminSecret(event)
  const token = getCookie(event, ADMIN_COOKIE_NAME)
  return {
    authenticated: await verifyAdminSessionToken(token, secret),
    isDevFallback,
  }
}

export async function setAdminSessionCookie(event: H3Event, secret: string) {
  const token = await createAdminSessionToken(secret)
  setCookie(event, ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: !import.meta.dev,
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  })
}

export function clearAdminSessionCookie(event: H3Event) {
  deleteCookie(event, ADMIN_COOKIE_NAME, { path: '/' })
}

export async function requireAdminSession(event: H3Event) {
  const { authenticated } = await isAdminAuthenticated(event)
  if (!authenticated) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Sesi admin tidak valid atau telah berakhir.',
    })
  }
}

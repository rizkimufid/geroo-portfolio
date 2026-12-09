import type { AdminLoginPayload, AdminSessionResponse } from '~~/shared/types/cms'

export default defineEventHandler(async (event): Promise<AdminSessionResponse> => {
  const clientIp = getRequestIP(event, { xForwardedFor: true }) ?? 'local-client'
  const rateCheck = checkAdminLoginRateLimit(clientIp)

  if (!rateCheck.allowed) {
    setResponseHeader(event, 'Retry-After', rateCheck.retryAfterSeconds)
    throw createError({
      statusCode: 429,
      statusMessage: `Terlalu banyak percobaan login. Coba lagi dalam ${rateCheck.retryAfterSeconds} detik.`,
    })
  }

  const { secret, isDevFallback } = getEventAdminSecret(event)

  if (!secret) {
    throw createError({
      statusCode: 503,
      statusMessage: 'NUXT_ADMIN_SECRET belum dikonfigurasi pada environment produksi.',
    })
  }

  const body = await readBody<Partial<AdminLoginPayload>>(event)
  const password = typeof body?.password === 'string' ? body.password : ''

  if (!(await compareSecretConstantTime(password, secret))) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Password admin tidak sesuai.',
    })
  }

  await setAdminSessionCookie(event, secret)

  return {
    authenticated: true,
    isDevFallback,
  }
})

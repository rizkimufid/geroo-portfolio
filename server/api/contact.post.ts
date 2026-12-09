import type { ContactApiResponse } from '~~/shared/types/contact'

export default defineEventHandler(async (event): Promise<ContactApiResponse> => {
  const clientIp = getRequestIP(event, { xForwardedFor: true }) ?? 'local-client'
  const rateCheck = checkContactRateLimit(clientIp)

  if (!rateCheck.allowed) {
    setResponseHeader(event, 'Retry-After', rateCheck.retryAfterSeconds)
    throw createError({
      statusCode: 429,
      statusMessage: 'Terlalu banyak permintaan pengiriman pesan.',
      data: {
        ok: false,
        message: `Batas pengiriman tercapai. Silakan coba kembali dalam ${rateCheck.retryAfterSeconds} detik.`,
      } satisfies ContactApiResponse,
    })
  }

  const rawBody = await readBody<unknown>(event)
  const validation = validateAndSanitizeContact(rawBody)

  if (validation.isBot) {
    return {
      ok: true,
      referenceId: 'GR-FILTERED',
      receivedAt: new Date().toISOString(),
      message: 'Terima kasih, pesan Anda telah diterima.',
    }
  }

  if (!validation.valid || !validation.sanitized) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Validasi formulir kontak gagal.',
      data: {
        ok: false,
        message: 'Mohon periksa kembali isian formulir yang belum sesuai.',
        errors: validation.errors,
      } satisfies ContactApiResponse,
    })
  }

  const referenceSuffix = Date.now().toString(36).toUpperCase().slice(-6)
  const referenceId = `GR-${referenceSuffix}`

  return {
    ok: true,
    referenceId,
    receivedAt: new Date().toISOString(),
    message: `Terima kasih ${validation.sanitized.name}, pesan Anda mengenai "${validation.sanitized.subject}" telah tercatat.`,
  }
})

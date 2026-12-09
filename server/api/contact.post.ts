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

  const config = useRuntimeConfig(event)
  const resendApiKey = config.resendApiKey?.trim() ?? ''
  const contactToEmail = config.contactToEmail?.trim() || 'rizkimufid.rm@gmail.com'

  if (!resendApiKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Layanan pengiriman email belum dikonfigurasi.',
      data: {
        ok: false,
        message: `Pengiriman formulir belum aktif. Silakan hubungi langsung melalui ${contactToEmail}.`,
      } satisfies ContactApiResponse,
    })
  }

  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        from: 'Geroo Portfolio <onboarding@resend.dev>',
        to: [contactToEmail],
        reply_to: validation.sanitized.email,
        subject: `[Portfolio] ${validation.sanitized.subject}`,
        text: `Dari: ${validation.sanitized.name} (${validation.sanitized.email})\n\n${validation.sanitized.message}`,
      },
    })
  }
  catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Gagal meneruskan pesan ke layanan email.',
      data: {
        ok: false,
        message: `Gagal mengirim pesan saat ini. Silakan hubungi langsung via ${contactToEmail}.`,
      } satisfies ContactApiResponse,
    })
  }

  const referenceSuffix = Date.now().toString(36).toUpperCase().slice(-6)
  const referenceId = `GR-${referenceSuffix}`

  return {
    ok: true,
    referenceId,
    receivedAt: new Date().toISOString(),
    message: `Terima kasih ${validation.sanitized.name}, pesan Anda mengenai "${validation.sanitized.subject}" telah terkirim.`,
  }
})

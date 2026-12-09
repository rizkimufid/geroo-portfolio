import type { CmsSaveResponse } from '~~/shared/types/cms'

export default defineEventHandler(async (event): Promise<CmsSaveResponse> => {
  await requireAdminSession(event)

  const body = await readBody<unknown>(event)
  const validation = validateAndSanitizePortfolioBundle(body)

  if (!validation.valid || !validation.sanitized) {
    throw createError({
      statusCode: 400,
      statusMessage: validation.error ?? 'Payload CMS tidak valid.',
    })
  }

  const saved = await writePortfolioBundle(validation.sanitized)

  return {
    ok: true,
    message: 'Perubahan konten CMS berhasil disimpan.',
    data: saved,
  }
})

import type { CmsSaveResponse } from '~~/shared/types/cms'

export default defineEventHandler(async (event): Promise<CmsSaveResponse> => {
  await requireAdminSession(event)

  const resetData = await resetPortfolioBundle()

  return {
    ok: true,
    message: 'Konten portfolio berhasil dikembalikan ke data awal.',
    data: resetData,
  }
})

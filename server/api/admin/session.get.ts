import type { AdminSessionResponse } from '~~/shared/types/cms'

export default defineEventHandler(async (event): Promise<AdminSessionResponse> => {
  return await isAdminAuthenticated(event)
})

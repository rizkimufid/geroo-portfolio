import type { AdminSessionResponse } from '~~/shared/types/cms'

export default defineEventHandler((event): AdminSessionResponse => {
  clearAdminSessionCookie(event)
  return {
    authenticated: false,
  }
})

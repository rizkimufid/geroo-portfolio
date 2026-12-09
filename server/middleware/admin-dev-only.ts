// Admin CMS hanya aktif saat development. Di production semua endpoint tulis/auth dijawab 404.
export default defineEventHandler((event) => {
  if (import.meta.dev) {
    return
  }

  const path = getRequestURL(event).pathname
  const isAdminApi = path.startsWith('/api/admin')
  const isCmsWrite = path.startsWith('/api/cms') && event.method !== 'GET'

  if (isAdminApi || isCmsWrite) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }
})

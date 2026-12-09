export default defineEventHandler(async (event) => {
  const name = getRouterParam(event, 'name') ?? ''

  if (!isSafeMediaFilename(name)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nama file media tidak valid.',
    })
  }

  const storage = useStorage('uploads')
  const raw = await storage.getItemRaw(name)

  if (!raw) {
    throw createError({
      statusCode: 404,
      statusMessage: 'File media tidak ditemukan.',
    })
  }

  setResponseHeader(event, 'Content-Type', resolveMimeFromFilename(name))
  setResponseHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')

  return raw
})

import type { CmsMediaUploadResponse } from '~~/shared/types/cms'

export default defineEventHandler(async (event): Promise<CmsMediaUploadResponse> => {
  await requireAdminSession(event)

  const parts = await readMultipartFormData(event)
  const filePart = parts?.find(part => part.name === 'file' && part.data)

  if (!filePart || !filePart.data) {
    throw createError({
      statusCode: 400,
      statusMessage: 'File media tidak ditemukan pada permintaan upload.',
    })
  }

  const check = validateMediaUpload({
    filename: filePart.filename,
    mimeType: filePart.type,
    sizeBytes: filePart.data.byteLength,
  })

  if (!check.valid || !check.safeFilename || !check.mediaType) {
    throw createError({
      statusCode: 400,
      statusMessage: check.error ?? 'Validasi media gagal.',
    })
  }

  const storage = useStorage('uploads')
  await storage.setItemRaw(check.safeFilename, filePart.data)

  return {
    ok: true,
    url: `/media/${check.safeFilename}`,
    filename: check.safeFilename,
    mediaType: check.mediaType,
    message: `Media "${check.safeFilename}" berhasil diunggah ke public/media/.`,
  }
})

import type { CmsCvUploadResponse } from '~~/shared/types/cms'

export default defineEventHandler(async (event): Promise<CmsCvUploadResponse> => {
  await requireAdminSession(event)

  const parts = await readMultipartFormData(event)
  const filePart = parts?.find(part => part.name === 'file' && part.data)

  if (!filePart || !filePart.data) {
    throw createError({
      statusCode: 400,
      statusMessage: 'File CV PDF tidak ditemukan pada permintaan upload.',
    })
  }

  const check = validatePdfUpload({
    filename: filePart.filename,
    mimeType: filePart.type,
    sizeBytes: filePart.data.byteLength,
  })

  if (!check.valid || !check.safeFilename) {
    throw createError({
      statusCode: 400,
      statusMessage: check.error ?? 'Validasi file CV PDF gagal.',
    })
  }

  const storage = useStorage('uploads')
  await storage.setItemRaw(check.safeFilename, filePart.data)

  return {
    ok: true,
    url: `/media/${check.safeFilename}`,
    filename: check.safeFilename,
    message: `CV "${check.safeFilename}" berhasil diunggah ke public/media/.`,
  }
})

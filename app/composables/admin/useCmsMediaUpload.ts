import type { CmsMediaUploadResponse } from '~~/shared/types/cms'

export function useCmsMediaUpload() {
  const uploading = ref<boolean>(false)
  const uploadError = ref<string>('')
  const uploadSuccess = ref<string>('')

  async function uploadProjectMedia(file: File): Promise<CmsMediaUploadResponse | null> {
    uploading.value = true
    uploadError.value = ''
    uploadSuccess.value = ''

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await $fetch<CmsMediaUploadResponse>('/api/cms/upload', {
        method: 'POST',
        body: formData,
      })

      uploadSuccess.value = res.message
      return res
    }
    catch (err: unknown) {
      const fetchErr = err as { data?: { statusMessage?: string, message?: string } }
      uploadError.value
        = fetchErr?.data?.statusMessage
          ?? fetchErr?.data?.message
          ?? 'Gagal mengunggah file media. Pastikan format MP4/WebM/GIF/PNG/JPG dan ukuran sesuai batas.'
      return null
    }
    finally {
      uploading.value = false
    }
  }

  function clearUploadFeedback() {
    uploadError.value = ''
    uploadSuccess.value = ''
  }

  return {
    uploading: readonly(uploading),
    uploadError: readonly(uploadError),
    uploadSuccess: readonly(uploadSuccess),
    uploadProjectMedia,
    clearUploadFeedback,
  }
}

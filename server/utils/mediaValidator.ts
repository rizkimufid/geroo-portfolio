import type { ProjectMediaType } from '~~/shared/types/portfolio'

export const MAX_VIDEO_BYTES = 15 * 1024 * 1024
export const MAX_IMAGE_BYTES = 6 * 1024 * 1024
export const MAX_PDF_BYTES = 10 * 1024 * 1024

interface AllowedMediaSpec {
  readonly ext: string
  readonly mediaType: ProjectMediaType
  readonly maxBytes: number
}

const ALLOWED_MIME_MAP: Record<string, AllowedMediaSpec> = {
  'video/mp4': { ext: 'mp4', mediaType: 'video', maxBytes: MAX_VIDEO_BYTES },
  'video/webm': { ext: 'webm', mediaType: 'video', maxBytes: MAX_VIDEO_BYTES },
  'image/gif': { ext: 'gif', mediaType: 'gif', maxBytes: MAX_IMAGE_BYTES },
  'image/webp': { ext: 'webp', mediaType: 'image', maxBytes: MAX_IMAGE_BYTES },
  'image/png': { ext: 'png', mediaType: 'image', maxBytes: MAX_IMAGE_BYTES },
  'image/jpeg': { ext: 'jpg', mediaType: 'image', maxBytes: MAX_IMAGE_BYTES },
}

const EXT_TO_MIME: Record<string, string> = {
  mp4: 'video/mp4',
  webm: 'video/webm',
  gif: 'image/gif',
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
}

export function isSafeMediaFilename(filename: string): boolean {
  return /^[a-z0-9][a-z0-9_-]{2,90}\.(mp4|webm|gif|webp|png|jpg)$/.test(filename)
}

export function resolveMimeFromFilename(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() ?? ''
  return EXT_TO_MIME[ext] ?? 'application/octet-stream'
}

export function validateMediaUpload(input: {
  filename?: string
  mimeType?: string
  sizeBytes: number
}): {
  valid: boolean
  error?: string
  mediaType?: ProjectMediaType
  safeFilename?: string
} {
  const normalizedMime = (input.mimeType ?? '').toLowerCase().trim()
  const spec = ALLOWED_MIME_MAP[normalizedMime]

  if (!spec) {
    return {
      valid: false,
      error: 'Format file tidak didukung. Gunakan MP4, WebM, GIF, WebP, PNG, atau JPG.',
    }
  }

  if (input.sizeBytes <= 0) {
    return {
      valid: false,
      error: 'File media kosong dan tidak dapat diunggah.',
    }
  }

  if (input.sizeBytes > spec.maxBytes) {
    const limitMb = Math.round(spec.maxBytes / (1024 * 1024))
    return {
      valid: false,
      error: `Ukuran file melebihi batas maksimal ${limitMb} MB untuk tipe ${spec.mediaType}.`,
    }
  }

  const rawBase = (input.filename ?? 'preview')
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'preview'

  const uniqueSuffix = Date.now().toString(36)
  const safeFilename = `${rawBase}-${uniqueSuffix}.${spec.ext}`

  return {
    valid: true,
    mediaType: spec.mediaType,
    safeFilename,
  }
}

export function validatePdfUpload(input: {
  filename?: string
  mimeType?: string
  sizeBytes: number
}): {
  valid: boolean
  error?: string
  safeFilename?: string
} {
  const normalizedMime = (input.mimeType ?? '').toLowerCase().trim()
  if (normalizedMime !== 'application/pdf') {
    return {
      valid: false,
      error: 'Format CV harus berupa file PDF (application/pdf).',
    }
  }

  if (input.sizeBytes <= 0) {
    return {
      valid: false,
      error: 'File PDF kosong dan tidak dapat diunggah.',
    }
  }

  if (input.sizeBytes > MAX_PDF_BYTES) {
    return {
      valid: false,
      error: 'Ukuran file CV melebihi batas maksimal 10 MB.',
    }
  }

  const rawBase = (input.filename ?? 'cv-rizki-mufid')
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'cv-resume'

  const uniqueSuffix = Date.now().toString(36)
  return {
    valid: true,
    safeFilename: `${rawBase}-${uniqueSuffix}.pdf`,
  }
}

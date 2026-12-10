import { describe, expect, it } from 'vitest'
import { createDefaultPortfolioBundle } from '~~/shared/data/portfolio'
import { validateAndSanitizePortfolioBundle } from '~~/server/utils/cmsValidator'
import {
  isSafeMediaFilename,
  MAX_IMAGE_BYTES,
  MAX_PDF_BYTES,
  MAX_VIDEO_BYTES,
  resolveMimeFromFilename,
  validateMediaUpload,
  validatePdfUpload,
} from '~~/server/utils/mediaValidator'

describe('mediaValidator & CMS media sanitization', () => {
  it('accepts allowed MP4/WebM/GIF/PNG/JPG uploads and generates safe filenames', () => {
    const mp4 = validateMediaUpload({
      filename: 'Demo Form Builder!!.mp4',
      mimeType: 'video/mp4',
      sizeBytes: 2 * 1024 * 1024,
    })
    expect(mp4.valid).toBe(true)
    expect(mp4.mediaType).toBe('video')
    expect(mp4.safeFilename).toMatch(/^demo-form-builder-[a-z0-9]+\.mp4$/)
    expect(isSafeMediaFilename(mp4.safeFilename!)).toBe(true)

    const gif = validateMediaUpload({
      filename: 'wellbore-3d.gif',
      mimeType: 'image/gif',
      sizeBytes: 1024 * 500,
    })
    expect(gif.valid).toBe(true)
    expect(gif.mediaType).toBe('gif')
  })

  it('rejects disallowed MIME types (SVG/EXE), oversized files, and path traversal names', () => {
    expect(
      validateMediaUpload({ filename: 'evil.svg', mimeType: 'image/svg+xml', sizeBytes: 500 }).valid,
    ).toBe(false)

    expect(
      validateMediaUpload({
        filename: 'huge.mp4',
        mimeType: 'video/mp4',
        sizeBytes: MAX_VIDEO_BYTES + 1,
      }).valid,
    ).toBe(false)

    expect(
      validateMediaUpload({
        filename: 'huge.png',
        mimeType: 'image/png',
        sizeBytes: MAX_IMAGE_BYTES + 1,
      }).valid,
    ).toBe(false)

    expect(isSafeMediaFilename('../secret.mp4')).toBe(false)
    expect(isSafeMediaFilename('good-preview-1a2b.webm')).toBe(true)
    expect(resolveMimeFromFilename('good-preview-1a2b.webm')).toBe('video/webm')
  })

  it('preserves valid relative /media/ URLs in CMS project validation', () => {
    const bundle = createDefaultPortfolioBundle()
    const withMedia = {
      ...bundle,
      projects: bundle.projects.map((p, idx) =>
        idx === 0
          ? {
              ...p,
              media: {
                type: 'video',
                src: '/media/demo-123.mp4',
                alt: 'Demo Form Builder',
                caption: 'Animasi alur builder',
              },
            }
          : p,
      ),
    }

    const res = validateAndSanitizePortfolioBundle(withMedia)
    expect(res.valid).toBe(true)
    expect(res.sanitized?.projects[0]?.media?.src).toBe('/media/demo-123.mp4')
    expect(res.sanitized?.projects[0]?.media?.type).toBe('video')
  })

  it('validates CV PDF uploads and rejects non-PDF or oversized PDFs', () => {
    const ok = validatePdfUpload({
      filename: 'CV Rizki Mufid 2026.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 1024 * 800,
    })
    expect(ok.valid).toBe(true)
    expect(ok.safeFilename).toMatch(/^cv-rizki-mufid-2026-[a-z0-9]+\.pdf$/)

    expect(
      validatePdfUpload({ filename: 'cv.docx', mimeType: 'application/msword', sizeBytes: 5000 }).valid,
    ).toBe(false)
    expect(
      validatePdfUpload({ filename: 'huge.pdf', mimeType: 'application/pdf', sizeBytes: MAX_PDF_BYTES + 1 }).valid,
    ).toBe(false)
  })
})

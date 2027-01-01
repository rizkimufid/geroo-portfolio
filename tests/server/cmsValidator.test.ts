import { describe, expect, it } from 'vitest'
import { createDefaultPortfolioBundle } from '~~/shared/data/portfolio'
import {
  compareSecretConstantTime,
  createAdminSessionToken,
  resolveAdminSecret,
  verifyAdminSessionToken,
} from '~~/server/utils/adminAuth'
import { validateAndSanitizePortfolioBundle } from '~~/server/utils/cmsValidator'

describe('cmsValidator & adminAuth security utilities', () => {
  it('validates and sanitizes a complete portfolio CMS bundle', () => {
    const bundle = createDefaultPortfolioBundle()
    const dirty = {
      ...bundle,
      profile: {
        ...bundle.profile,
        name: '<b>Geroo</b> <script>alert(1)</script>',
        cvUrl: '/media/cv-rizki-mufid.pdf',
      },
    }

    const res = validateAndSanitizePortfolioBundle(dirty)
    expect(res.valid).toBe(true)
    expect(res.sanitized?.profile.name).toBe('Geroo alert(1)')
    expect(res.sanitized?.profile.cvUrl).toBe('/media/cv-rizki-mufid.pdf')
    expect(res.sanitized?.projects.length).toBe(bundle.projects.length)
    expect(res.sanitized?.education.length).toBe(bundle.education.length)
    expect(res.sanitized?.personal?.headline).toBeTruthy()
  })

  it('sanitizes personal /about content and drops unsafe gallery URLs', () => {
    const bundle = createDefaultPortfolioBundle()
    const res = validateAndSanitizePortfolioBundle({
      ...bundle,
      personal: {
        headline: '<b>Tentang</b> Saya',
        intro: 'Ringkasan <script>x()</script> aman',
        storyParagraphs: ['Paragraf 1', '', 'Paragraf 2'],
        portraitUrl: 'javascript:alert(1)',
        interests: ['UI Motion', ''],
        gallery: [
          { id: 'bad', src: 'javascript:evil()', alt: 'Bad' },
          { id: 'ok-1', src: '/media/foto-1.webp', alt: 'Ok', caption: '<i>Campus</i>', tag: 'Lab' },
        ],
      },
    })

    expect(res.valid).toBe(true)
    expect(res.sanitized?.personal?.headline).toBe('Tentang Saya')
    expect(res.sanitized?.personal?.intro).toBe('Ringkasan x() aman')
    expect(res.sanitized?.personal?.portraitUrl).toBeUndefined()
    expect(res.sanitized?.personal?.storyParagraphs).toEqual(['Paragraf 1', 'Paragraf 2'])
    expect(res.sanitized?.personal?.interests).toEqual(['UI Motion'])
    expect(res.sanitized?.personal?.gallery.length).toBe(1)
    expect(res.sanitized?.personal?.gallery[0]?.caption).toBe('Campus')

    const legacyWithoutPersonal = { ...bundle }
    delete (legacyWithoutPersonal as { personal?: unknown }).personal
    const legacyRes = validateAndSanitizePortfolioBundle(legacyWithoutPersonal)
    expect(legacyRes.valid).toBe(true)
    expect(legacyRes.sanitized?.personal?.headline).toBeTruthy()
  })

  it('sanitizes experiences[].photos and enforces max 12 safe photos per experience', () => {
    const bundle = createDefaultPortfolioBundle()
    const firstExp = bundle.experiences[0]!
    const manyPhotos = Array.from({ length: 14 }, (_, idx) => ({
      id: `p${idx + 1}`,
      src: `/media/demo-${idx + 1}.webp`,
      alt: `Demo ${idx + 1}`,
      caption: idx === 0 ? '<b>Demo</b>' : `Caption ${idx + 1}`,
      tag: idx === 0 ? '<i>Team</i>' : undefined,
    }))
    const res = validateAndSanitizePortfolioBundle({
      ...bundle,
      experiences: [
        {
          ...firstExp,
          photos: [
            { id: 'bad', src: 'javascript:alert(1)', alt: 'Bad' },
            ...manyPhotos,
          ],
        },
      ],
    })

    expect(res.valid).toBe(true)
    const savedPhotos = res.sanitized?.experiences[0]?.photos ?? []
    expect(savedPhotos.length).toBe(12)
    expect(savedPhotos[0]?.id).toBe('p1')
    expect(savedPhotos[0]?.caption).toBe('Demo')
    expect(savedPhotos[0]?.tag).toBe('Team')
  })

  it('rejects invalid bundles with empty projects or invalid profile email', () => {
    const bundle = createDefaultPortfolioBundle()
    const noProjects = validateAndSanitizePortfolioBundle({
      ...bundle,
      projects: [],
    })
    expect(noProjects.valid).toBe(false)

    const badEmail = validateAndSanitizePortfolioBundle({
      ...bundle,
      profile: {
        ...bundle.profile,
        email: 'invalid-email',
      },
    })
    expect(badEmail.valid).toBe(false)
  })

  it('signs and verifies HMAC admin session tokens and enforces production secret', async () => {
    const now = 1_700_000_000_000
    const token = await createAdminSessionToken('super-secret-key', now)

    expect(await verifyAdminSessionToken(token, 'super-secret-key', now + 1000)).toBe(true)
    expect(await verifyAdminSessionToken(token, 'wrong-secret', now + 1000)).toBe(false)
    expect(await verifyAdminSessionToken(token, 'super-secret-key', now + 48 * 3600 * 1000)).toBe(false)

    expect(await compareSecretConstantTime('secret-123', 'secret-123')).toBe(true)
    expect(await compareSecretConstantTime('secret-123', 'secret-124')).toBe(false)

    expect(resolveAdminSecret('', true).isDevFallback).toBe(true)
    expect(resolveAdminSecret('', false).secret).toBe('')
  })
})

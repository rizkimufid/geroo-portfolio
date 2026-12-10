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

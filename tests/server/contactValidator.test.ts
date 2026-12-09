import { beforeEach, describe, expect, it } from 'vitest'
import {
  sanitizePlainText,
  validateAndSanitizeContact,
} from '~~/server/utils/contactValidator'
import {
  checkAdminLoginRateLimit,
  checkContactRateLimit,
  resetAdminLoginRateLimiter,
  resetContactRateLimiter,
} from '~~/server/utils/rateLimiter'

describe('contactValidator & rateLimiter security utilities', () => {
  beforeEach(() => {
    resetContactRateLimiter()
    resetAdminLoginRateLimiter()
  })

  it('strips dangerous HTML tags and control characters while preserving math/comparison symbols', () => {
    const dirty = 'Halo <script>alert("xss")</script>\u0000 Dunia <b>Fullstack</b>'
    expect(sanitizePlainText(dirty)).toBe('Halo alert("xss") Dunia Fullstack')
    expect(sanitizePlainText('Balasan rata-rata < 24 jam kerja & A -> B (< 50ms)')).toBe(
      'Balasan rata-rata < 24 jam kerja & A -> B (< 50ms)',
    )
  })

  it('accepts valid payloads and returns sanitized fields', () => {
    const res = validateAndSanitizeContact({
      name: '  Budi Santoso  ',
      email: 'BUDI@Perusahaan.co.id',
      subject: 'Diskusi Arsitektur SaaS',
      message: 'Kami ingin membangun platform B2B baru pada kuartal depan.',
      website: '',
    })

    expect(res.valid).toBe(true)
    expect(res.sanitized?.name).toBe('Budi Santoso')
    expect(res.sanitized?.email).toBe('budi@perusahaan.co.id')
  })

  it('rejects invalid fields and catches non-empty honeypot bots', () => {
    const invalid = validateAndSanitizeContact({
      name: 'A',
      email: 'bukan-email',
      subject: 'Hi',
      message: 'Pendek',
    })

    expect(invalid.valid).toBe(false)
    expect(invalid.errors.name).toBeDefined()
    expect(invalid.errors.email).toBeDefined()
    expect(invalid.errors.subject).toBeDefined()
    expect(invalid.errors.message).toBeDefined()

    const botAttempt = validateAndSanitizeContact({
      name: 'Spam Bot',
      email: 'bot@spam.test',
      subject: 'Promo Murah',
      message: 'Klik tautan spam otomatis berikut ini sekarang juga.',
      website: 'https://spam-link.example',
    })

    expect(botAttempt.valid).toBe(false)
    expect(botAttempt.isBot).toBe(true)
  })

  it('enforces sliding-window IP rate limit after 5 submissions', () => {
    const baseTime = 1_700_000_000_000
    for (let i = 0; i < 5; i += 1) {
      expect(checkContactRateLimit('203.0.113.10', baseTime + i * 1000).allowed).toBe(true)
    }

    const sixth = checkContactRateLimit('203.0.113.10', baseTime + 6000)
    expect(sixth.allowed).toBe(false)
    expect(sixth.retryAfterSeconds).toBeGreaterThan(0)
  })

  it('enforces sliding-window rate limit on admin login attempts', () => {
    const baseTime = 1_700_000_000_000
    for (let i = 0; i < 8; i += 1) {
      expect(checkAdminLoginRateLimit('127.0.0.1', baseTime + i * 500).allowed).toBe(true)
    }

    const ninth = checkAdminLoginRateLimit('127.0.0.1', baseTime + 5000)
    expect(ninth.allowed).toBe(false)
    expect(ninth.retryAfterSeconds).toBeGreaterThan(0)
  })
})

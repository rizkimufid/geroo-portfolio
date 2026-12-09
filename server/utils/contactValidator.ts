import type {
  ContactFieldErrors,
  ContactValidationResult,
} from '~~/shared/types/contact'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function sanitizePlainText(raw: string): string {
  return raw
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .trim()
}

export function validateAndSanitizeContact(input: unknown): ContactValidationResult {
  if (!input || typeof input !== 'object') {
    return {
      valid: false,
      errors: {
        message: 'Payload permintaan tidak valid.',
      },
    }
  }

  const record = input as Record<string, unknown>

  const honeypot = typeof record.website === 'string' ? record.website.trim() : ''
  if (honeypot.length > 0) {
    return {
      valid: false,
      isBot: true,
      errors: {},
    }
  }

  const name = typeof record.name === 'string' ? sanitizePlainText(record.name) : ''
  const email = typeof record.email === 'string' ? sanitizePlainText(record.email).toLowerCase() : ''
  const subject = typeof record.subject === 'string' ? sanitizePlainText(record.subject) : ''
  const message = typeof record.message === 'string' ? sanitizePlainText(record.message) : ''

  const errors: ContactFieldErrors = {}

  if (name.length < 2) {
    errors.name = 'Nama minimal terdiri dari 2 karakter.'
  }
  else if (name.length > 80) {
    errors.name = 'Nama maksimal 80 karakter.'
  }

  if (!email) {
    errors.email = 'Alamat email wajib diisi.'
  }
  else if (!EMAIL_REGEX.test(email) || email.length > 120) {
    errors.email = 'Format alamat email tidak valid.'
  }

  if (subject.length < 3) {
    errors.subject = 'Subjek diskusi minimal 3 karakter.'
  }
  else if (subject.length > 120) {
    errors.subject = 'Subjek maksimal 120 karakter.'
  }

  if (message.length < 15) {
    errors.message = 'Pesan minimal terdiri dari 15 karakter setelah sanitasi.'
  }
  else if (message.length > 2000) {
    errors.message = 'Pesan maksimal 2000 karakter.'
  }

  if (Object.keys(errors).length > 0) {
    return {
      valid: false,
      errors,
    }
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      subject,
      message,
    },
  }
}

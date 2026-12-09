export interface ContactRequestPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string
}

export interface SanitizedContactData {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactFieldKey = 'name' | 'email' | 'subject' | 'message'

export type ContactFieldErrors = Partial<Record<ContactFieldKey, string>>

export interface ContactValidationResult {
  valid: boolean
  isBot?: boolean
  errors: ContactFieldErrors
  sanitized?: SanitizedContactData
}

export type ContactSubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export interface ContactApiResponse {
  ok: boolean
  referenceId?: string
  receivedAt?: string
  message: string
  errors?: ContactFieldErrors
}

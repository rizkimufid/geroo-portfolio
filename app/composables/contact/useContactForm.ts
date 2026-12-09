import type {
  ContactApiResponse,
  ContactFieldErrors,
  ContactFieldKey,
  ContactRequestPayload,
  ContactSubmitStatus,
} from '~~/shared/types/contact'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContactField(
  field: ContactFieldKey,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim()

  switch (field) {
    case 'name':
      if (value.length < 2) {
        return 'Nama minimal terdiri dari 2 karakter.'
      }
      if (value.length > 80) {
        return 'Nama maksimal 80 karakter.'
      }
      return undefined

    case 'email':
      if (!value) {
        return 'Alamat email wajib diisi.'
      }
      if (!EMAIL_PATTERN.test(value) || value.length > 120) {
        return 'Masukkan format alamat email yang valid.'
      }
      return undefined

    case 'subject':
      if (value.length < 3) {
        return 'Subjek diskusi minimal 3 karakter.'
      }
      if (value.length > 120) {
        return 'Subjek maksimal 120 karakter.'
      }
      return undefined

    case 'message':
      if (value.length < 15) {
        return 'Ceritakan kebutuhan Anda minimal 15 karakter.'
      }
      if (value.length > 2000) {
        return 'Pesan maksimal 2000 karakter.'
      }
      return undefined
  }
}

export function validateContactFormClient(payload: ContactRequestPayload): ContactFieldErrors {
  const errors: ContactFieldErrors = {}
  const fields: readonly ContactFieldKey[] = ['name', 'email', 'subject', 'message']

  for (const key of fields) {
    const message = validateContactField(key, payload[key])
    if (message) {
      errors[key] = message
    }
  }

  return errors
}

function omitFieldError(
  errors: ContactFieldErrors,
  field: ContactFieldKey,
): ContactFieldErrors {
  return Object.fromEntries(
    Object.entries(errors).filter(([key]) => key !== field),
  ) as ContactFieldErrors
}

export function useContactForm() {
  const form = reactive<ContactRequestPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  })

  const touched = reactive<Record<ContactFieldKey, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  })

  const fieldErrors = ref<ContactFieldErrors>({})
  const status = ref<ContactSubmitStatus>('idle')
  const serverMessage = ref<string>('')
  const referenceId = ref<string>('')

  function handleBlur(field: ContactFieldKey) {
    touched[field] = true
    const errorMsg = validateContactField(field, form[field])
    if (errorMsg) {
      fieldErrors.value = {
        ...fieldErrors.value,
        [field]: errorMsg,
      }
    }
    else {
      fieldErrors.value = omitFieldError(fieldErrors.value, field)
    }
  }

  function handleFieldInput(field: ContactFieldKey) {
    if (!touched[field]) {
      return
    }
    const errorMsg = validateContactField(field, form[field])
    if (!errorMsg && fieldErrors.value[field]) {
      fieldErrors.value = omitFieldError(fieldErrors.value, field)
    }
  }

  function resetForm() {
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    form.website = ''
    touched.name = false
    touched.email = false
    touched.subject = false
    touched.message = false
    fieldErrors.value = {}
    status.value = 'idle'
    serverMessage.value = ''
    referenceId.value = ''
  }

  async function submitContact() {
    touched.name = true
    touched.email = true
    touched.subject = true
    touched.message = true

    const clientErrors = validateContactFormClient(form)
    fieldErrors.value = clientErrors

    if (Object.keys(clientErrors).length > 0) {
      status.value = 'error'
      serverMessage.value = 'Mohon periksa kembali kolom yang ditandai sebelum mengirim.'
      return
    }

    status.value = 'submitting'
    serverMessage.value = ''

    try {
      const response = await $fetch<ContactApiResponse>('/api/contact', {
        method: 'POST',
        body: {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          website: form.website,
        },
      })

      status.value = 'success'
      serverMessage.value = response.message
      referenceId.value = response.referenceId ?? ''

      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
      form.website = ''
      touched.name = false
      touched.email = false
      touched.subject = false
      touched.message = false
      fieldErrors.value = {}
    }
    catch (err: unknown) {
      status.value = 'error'
      const fetchErr = err as {
        data?: { data?: ContactApiResponse, statusMessage?: string, message?: string }
      }
      const payload = fetchErr?.data?.data
      if (payload?.errors) {
        fieldErrors.value = payload.errors
      }
      serverMessage.value
        = payload?.message
          ?? fetchErr?.data?.statusMessage
          ?? 'Terjadi kendala saat mengirim pesan. Silakan coba lagi atau gunakan email langsung.'
    }
  }

  return {
    form,
    fieldErrors: readonly(fieldErrors),
    status: readonly(status),
    serverMessage: readonly(serverMessage),
    referenceId: readonly(referenceId),
    handleBlur,
    handleFieldInput,
    submitContact,
    resetForm,
  }
}

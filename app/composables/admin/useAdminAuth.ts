import type { AdminSessionResponse } from '~~/shared/types/cms'

export function useAdminAuth() {
  const authenticated = useState<boolean>('admin:authenticated', () => false)
  const isDevFallback = useState<boolean>('admin:dev-fallback', () => false)
  const checking = ref<boolean>(true)
  const submitting = ref<boolean>(false)
  const authError = ref<string>('')
  const passwordInput = ref<string>('')

  async function checkSession() {
    checking.value = true
    authError.value = ''
    try {
      const res = await $fetch<AdminSessionResponse>('/api/admin/session')
      authenticated.value = res.authenticated
      isDevFallback.value = Boolean(res.isDevFallback)
    }
    catch {
      authenticated.value = false
    }
    finally {
      checking.value = false
    }
  }

  async function login() {
    if (!passwordInput.value.trim()) {
      authError.value = 'Masukkan password admin terlebih dahulu.'
      return false
    }

    submitting.value = true
    authError.value = ''

    try {
      const res = await $fetch<AdminSessionResponse>('/api/admin/login', {
        method: 'POST',
        body: { password: passwordInput.value },
      })
      authenticated.value = res.authenticated
      isDevFallback.value = Boolean(res.isDevFallback)
      passwordInput.value = ''
      return true
    }
    catch (err: unknown) {
      const fetchErr = err as { data?: { statusMessage?: string, message?: string } }
      authError.value
        = fetchErr?.data?.statusMessage
          ?? fetchErr?.data?.message
          ?? 'Login gagal. Periksa kembali password admin Anda.'
      return false
    }
    finally {
      submitting.value = false
    }
  }

  async function logout() {
    submitting.value = true
    try {
      await $fetch('/api/admin/logout', { method: 'POST' })
    }
    finally {
      authenticated.value = false
      submitting.value = false
    }
  }

  return {
    authenticated: readonly(authenticated),
    isDevFallback: readonly(isDevFallback),
    checking: readonly(checking),
    submitting: readonly(submitting),
    authError: readonly(authError),
    passwordInput,
    checkSession,
    login,
    logout,
  }
}

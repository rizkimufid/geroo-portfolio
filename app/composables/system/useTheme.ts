export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'geroo:theme'
export const LIGHT_THEME_COLOR = '#FBFBF9'
export const DARK_THEME_COLOR = '#121214'

export function parseStoredThemePreference(raw: string | null | undefined): ThemePreference {
  if (raw === 'light' || raw === 'dark' || raw === 'system') {
    return raw
  }
  return 'system'
}

export function resolveThemeMode(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (preference === 'dark') {
    return 'dark'
  }
  if (preference === 'light') {
    return 'light'
  }
  return systemPrefersDark ? 'dark' : 'light'
}

function applyThemeToDocument(resolved: ResolvedTheme) {
  if (!import.meta.client) {
    return
  }
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')

  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute(
      'content',
      resolved === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR,
    )
  }
}

export function useTheme() {
  const preference = useState<ThemePreference>('system:theme-preference', () => 'light')
  const systemPrefersDark = useState<boolean>('system:prefers-dark', () => false)

  const resolvedTheme = computed<ResolvedTheme>(() =>
    resolveThemeMode(preference.value, systemPrefersDark.value),
  )

  const isDark = computed<boolean>(() => resolvedTheme.value === 'dark')

  function setTheme(next: ThemePreference): ResolvedTheme {
    preference.value = next
    if (import.meta.client) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next)
      }
      catch {
        // Ignore storage errors in restricted browsing modes
      }
    }
    const resolved = resolveThemeMode(next, systemPrefersDark.value)
    applyThemeToDocument(resolved)
    return resolved
  }

  function toggleTheme(): ResolvedTheme {
    return setTheme(isDark.value ? 'light' : 'dark')
  }

  function registerThemeSync() {
    let mediaQuery: MediaQueryList | null = null

    function handleSystemChange(event: MediaQueryListEvent) {
      systemPrefersDark.value = event.matches
      if (preference.value === 'system') {
        applyThemeToDocument(resolveThemeMode('system', event.matches))
      }
    }

    onMounted(() => {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY)
        preference.value = stored ? parseStoredThemePreference(stored) : 'light'
      }
      catch {
        preference.value = 'light'
      }

      if (typeof window.matchMedia === 'function') {
        mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        systemPrefersDark.value = mediaQuery.matches
        mediaQuery.addEventListener('change', handleSystemChange)
      }

      applyThemeToDocument(resolvedTheme.value)
    })

    onScopeDispose(() => {
      mediaQuery?.removeEventListener('change', handleSystemChange)
      mediaQuery = null
    })
  }

  return {
    preference: readonly(preference),
    resolvedTheme,
    isDark,
    setTheme,
    toggleTheme,
    registerThemeSync,
  }
}

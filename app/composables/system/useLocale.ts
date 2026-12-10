import { UI_COPY, type LocaleCode, type UiCopyDictionary } from '~/utils/i18n'

export const LOCALE_STORAGE_KEY = 'geroo:locale'

export function parseStoredLocale(raw: string | null | undefined): LocaleCode {
  if (raw === 'en' || raw === 'id') {
    return raw
  }
  return 'id'
}

export function useLocale() {
  const locale = useState<LocaleCode>('system:locale', () => 'id')
  const copy = computed<UiCopyDictionary>(() => UI_COPY[locale.value])

  function setLocale(next: LocaleCode): LocaleCode {
    locale.value = next
    if (import.meta.client) {
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, next)
      }
      catch {
        // Ignore storage errors
      }
    }
    return next
  }

  function toggleLocale(): LocaleCode {
    return setLocale(locale.value === 'id' ? 'en' : 'id')
  }

  function registerLocaleSync() {
    useHead({
      htmlAttrs: {
        lang: locale,
      },
    })

    onMounted(() => {
      try {
        const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
        if (stored === 'en' || stored === 'id') {
          locale.value = stored
        }
      }
      catch {
        // Keep default locale
      }
    })
  }

  return {
    locale: readonly(locale),
    copy,
    setLocale,
    toggleLocale,
    registerLocaleSync,
  }
}

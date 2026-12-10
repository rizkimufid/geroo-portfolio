import { describe, expect, it } from 'vitest'
import { parseStoredLocale } from '~/composables/system/useLocale'
import { UI_COPY } from '~/utils/i18n'

describe('useLocale & UI_COPY dictionary', () => {
  it('parses valid locales and defaults unknown values to id', () => {
    expect(parseStoredLocale('id')).toBe('id')
    expect(parseStoredLocale('en')).toBe('en')
    expect(parseStoredLocale('fr')).toBe('id')
    expect(parseStoredLocale(null)).toBe('id')
  })

  it('provides complete matching section and CTA keys for both id and en', () => {
    expect(Object.keys(UI_COPY.id)).toEqual(Object.keys(UI_COPY.en))
    expect(Object.keys(UI_COPY.id.nav)).toEqual(Object.keys(UI_COPY.en.nav))
    expect(UI_COPY.id.hero.downloadCv.length).toBeGreaterThan(3)
    expect(UI_COPY.en.hero.downloadCv.length).toBeGreaterThan(3)
  })
})

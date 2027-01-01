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

  it('maintains recursive key parity between UI_COPY.id and UI_COPY.en with non-empty strings', () => {
    function assertRecursiveParity(idNode: unknown, enNode: unknown, path: string) {
      expect(typeof idNode, `Type mismatch at ${path}`).toBe(typeof enNode)
      if (typeof idNode === 'string') {
        expect(idNode.trim().length, `Empty id string at ${path}`).toBeGreaterThan(0)
        expect((enNode as string).trim().length, `Empty en string at ${path}`).toBeGreaterThan(0)
        return
      }
      expect(idNode, `Null node at ${path}`).not.toBeNull()
      expect(enNode, `Null node at ${path}`).not.toBeNull()
      const idRecord = idNode as Record<string, unknown>
      const enRecord = enNode as Record<string, unknown>
      expect(Object.keys(idRecord).sort(), `Keys mismatch at ${path}`).toEqual(
        Object.keys(enRecord).sort(),
      )
      for (const key of Object.keys(idRecord)) {
        assertRecursiveParity(idRecord[key], enRecord[key], `${path}.${key}`)
      }
    }

    assertRecursiveParity(UI_COPY.id, UI_COPY.en, 'UI_COPY')

    expect(Object.keys(UI_COPY.id.command.groups)).toEqual([
      'Studi Kasus',
      'Aksi Cepat',
      'Filter Arsitektur',
      'Navigasi',
    ])
    expect(Object.keys(UI_COPY.en.command.groups)).toEqual(
      Object.keys(UI_COPY.id.command.groups),
    )
    expect(Object.keys(UI_COPY.id.stack.layers)).toEqual(['all', 'frontend', 'backend', 'infra'])
    expect(Object.keys(UI_COPY.en.stack.layers)).toEqual(['all', 'frontend', 'backend', 'infra'])
    expect(Object.keys(UI_COPY.id.playground.experiments)).toEqual(
      Object.keys(UI_COPY.en.playground.experiments),
    )
    expect(UI_COPY.id.hero.headlineLead).toBeTruthy()
    expect(UI_COPY.id.hero.headlineItalic).toBeTruthy()
    expect(UI_COPY.id.hero.headlineTail).toBeTruthy()
    expect(UI_COPY.en.hero.headlineLead).toBeTruthy()
    expect(UI_COPY.en.hero.headlineItalic).toBeTruthy()
    expect(UI_COPY.en.hero.headlineTail).toBeTruthy()
    expect(UI_COPY.id.footer.editionBasalt).toContain('Basalt')
    expect(UI_COPY.id.footer.editionChalk).toContain('Chalk')
    expect(UI_COPY.en.footer.editionBasalt).toContain('Basalt')
    expect(UI_COPY.en.footer.editionChalk).toContain('Chalk')
  })

  it('removes internal CMS/API copy leaks (noteSlot and validatedNote) from public UI_COPY', () => {
    expect('noteSlot' in UI_COPY.id.about).toBe(false)
    expect('noteSlot' in UI_COPY.en.about).toBe(false)
    expect('validatedNote' in UI_COPY.id.contact).toBe(false)
    expect('validatedNote' in UI_COPY.en.contact).toBe(false)
  })
})

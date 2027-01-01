import { describe, expect, it } from 'vitest'
import {
  DARK_THEME_COLOR,
  LIGHT_THEME_COLOR,
  THEME_STORAGE_KEY,
  parseStoredThemePreference,
  resolveThemeMode,
} from '~/composables/system/useTheme'

describe('useTheme pure helpers', () => {
  it('parses valid theme preferences and defaults invalid values to system', () => {
    expect(parseStoredThemePreference('light')).toBe('light')
    expect(parseStoredThemePreference('dark')).toBe('dark')
    expect(parseStoredThemePreference('system')).toBe('system')
    expect(parseStoredThemePreference(null)).toBe('system')
    expect(parseStoredThemePreference('neon-mode')).toBe('system')
  })

  it('resolves effective theme mode from explicit preference or system setting', () => {
    expect(resolveThemeMode('light', true)).toBe('light')
    expect(resolveThemeMode('dark', false)).toBe('dark')
    expect(resolveThemeMode('system', true)).toBe('dark')
    expect(resolveThemeMode('system', false)).toBe('light')
  })

  it('exports dark and light theme constants', () => {
    expect(THEME_STORAGE_KEY).toBe('geroo:theme')
    expect(DARK_THEME_COLOR).toBe('#121214')
    expect(LIGHT_THEME_COLOR).toBe('#FBFBF9')
  })
})

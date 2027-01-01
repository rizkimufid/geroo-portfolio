import { describe, expect, it, vi } from 'vitest'
import {
  autocompleteTerminalInput,
  executeTerminalInput,
} from '~/composables/terminal/useTerminalCommands'
import {
  DEFAULT_PORTFOLIO_PROFILE,
  DEFAULT_STACK_ITEMS,
} from '~~/shared/data/portfolio'
import type { TerminalActionHandlers } from '~~/shared/types/workbench'

function createMockHandlers(overrides: Partial<TerminalActionHandlers> = {}): TerminalActionHandlers {
  return {
    onInspectProject: vi.fn((slug: string) => slug === 'dynamic-form-ecosystem'),
    onGotoProject: vi.fn((slug: string) => slug === 'dynamic-form-ecosystem'),
    onFilterStack: vi.fn((query: string) =>
      query === 'vue'
        ? { matched: true, label: 'Vue.js' }
        : { matched: false, label: query },
    ),
    onResetFilter: vi.fn(),
    onNavigateSection: vi.fn(),
    onCopyEmail: vi.fn(async () => true),
    onToggleTheme: vi.fn((mode?: 'light' | 'dark' | 'system') => (mode === 'dark' ? 'dark' : 'light')),
    onToggleLocale: vi.fn((next?: 'id' | 'en') => next ?? 'en'),
    ...overrides,
  }
}

describe('useTerminalCommands', () => {
  it('autocompletes top-level commands and Rizki Mufid CV project/layer arguments', () => {
    expect(autocompleteTerminalInput('who')).toBe('whoami')
    expect(autocompleteTerminalInput('inspect dyn')).toBe('inspect dynamic-form-ecosystem')
    expect(autocompleteTerminalInput('stack front')).toBe('stack frontend')
    expect(autocompleteTerminalInput('filter mic')).toBe('filter micro-frontend')
  })

  it('executes whoami, projects, and stack commands accurately', async () => {
    const handlers = createMockHandlers()

    const whoamiRes = await executeTerminalInput('whoami', handlers)
    expect(whoamiRes.lines[0]?.text).toContain('Rizki Mufid')

    const projectsRes = await executeTerminalInput('projects', handlers)
    expect(projectsRes.lines.some(line => line.text.includes('dynamic-form-ecosystem'))).toBe(true)

    const frontendStackRes = await executeTerminalInput('stack frontend', handlers)
    expect(frontendStackRes.lines[0]?.text).toContain('FRONTEND')
    expect(frontendStackRes.lines.some(line => line.text.includes('Vue.js'))).toBe(true)
  })

  it('triggers inspect and filter handlers and handles unknown commands cleanly', async () => {
    const handlers = createMockHandlers()

    const inspectOk = await executeTerminalInput('inspect dynamic-form-ecosystem', handlers)
    expect(handlers.onInspectProject).toHaveBeenCalledWith('dynamic-form-ecosystem')
    expect(inspectOk.lines[0]?.tone).toBe('success')

    const inspectFail = await executeTerminalInput('inspect tidak-ada', handlers)
    expect(inspectFail.lines[0]?.tone).toBe('error')

    const filterOk = await executeTerminalInput('filter vue', handlers)
    expect(handlers.onFilterStack).toHaveBeenCalledWith('vue')
    expect(handlers.onNavigateSection).toHaveBeenCalledWith('stack')
    expect(filterOk.lines[0]?.tone).toBe('success')

    const clearRes = await executeTerminalInput('clear', handlers)
    expect(clearRes.clear).toBe(true)

    const unknownRes = await executeTerminalInput('foobar', handlers)
    expect(unknownRes.lines[0]?.tone).toBe('error')

    expect(autocompleteTerminalInput('theme da')).toBe('theme dark')
    const themeRes = await executeTerminalInput('theme dark', handlers)
    expect(handlers.onToggleTheme).toHaveBeenCalledWith('dark')
    expect(themeRes.lines[0]?.tone).toBe('success')
    expect(themeRes.lines[0]?.text).toContain('Basalt')

    const themeLightRes = await executeTerminalInput('theme light', handlers)
    expect(handlers.onToggleTheme).toHaveBeenCalledWith('light')
    expect(themeLightRes.lines[0]?.tone).toBe('success')
    expect(themeLightRes.lines[0]?.text).toContain('Chalk')

    const themeBad = await executeTerminalInput('theme neon', handlers)
    expect(themeBad.lines[0]?.tone).toBe('error')

    expect(autocompleteTerminalInput('lang e')).toBe('lang en')
    const langRes = await executeTerminalInput('lang en', handlers)
    expect(handlers.onToggleLocale).toHaveBeenCalledWith('en')
    expect(langRes.lines[0]?.tone).toBe('success')

    const langBad = await executeTerminalInput('lang jp', handlers)
    expect(langBad.lines[0]?.tone).toBe('error')
  })

  it('uses dynamic-form-ecosystem fallback when project list is empty', async () => {
    const handlers = createMockHandlers()
    const emptyContext = {
      profile: DEFAULT_PORTFOLIO_PROFILE,
      projects: [],
      stackItems: DEFAULT_STACK_ITEMS,
    }

    const projectsEmpty = await executeTerminalInput('projects', handlers, emptyContext)
    const projectsText = projectsEmpty.lines.map(l => l.text).join('\n')
    expect(projectsText).toContain('dynamic-form-ecosystem')
    expect(projectsText).not.toContain('karya-design-system')

    const inspectEmpty = await executeTerminalInput('inspect', handlers, emptyContext)
    expect(inspectEmpty.lines[0]?.tone).toBe('error')
    expect(inspectEmpty.lines[0]?.text).toContain('dynamic-form-ecosystem')
    expect(inspectEmpty.lines[0]?.text).not.toContain('karya-design-system')

    const gotoEmpty = await executeTerminalInput('goto', handlers, emptyContext)
    expect(gotoEmpty.lines[0]?.tone).toBe('error')
    expect(gotoEmpty.lines[0]?.text).toContain('dynamic-form-ecosystem')
    expect(gotoEmpty.lines[0]?.text).not.toContain('karya-design-system')
  })
})

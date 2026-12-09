import { describe, expect, it } from 'vitest'
import {
  ENGINEERING_PRINCIPLES,
  NAV_SECTIONS,
  PORTFOLIO_PROFILE,
  PROJECT_CASE_STUDIES,
  STACK_ITEMS,
  STACK_LAYERS,
} from '~/data'
import { TERMINAL_QUICK_COMMANDS } from '~/composables/terminal/useTerminalCommands'
import { PHOSPHOR_ICON_REGISTRY, resolvePhosphorIcon } from '~/utils/iconRegistry'
import { APP_ICON_NAMES } from '~~/shared/types/icons'

describe('iconRegistry (Phosphor dual-weight line/fill mapping)', () => {
  it('maps every declared AppIconName to a valid Vue component', () => {
    for (const iconName of APP_ICON_NAMES) {
      expect(PHOSPHOR_ICON_REGISTRY[iconName]).toBeDefined()
      expect(resolvePhosphorIcon(iconName)).toBe(PHOSPHOR_ICON_REGISTRY[iconName])
    }
  })

  it('resolves all icons referenced across portfolio data and workbench chips', () => {
    const referencedIcons = [
      ...NAV_SECTIONS.map(item => item.icon),
      ...PORTFOLIO_PROFILE.socials.map(item => item.icon),
      ...STACK_LAYERS.map(item => item.icon),
      ...STACK_ITEMS.map(item => item.icon),
      ...ENGINEERING_PRINCIPLES.map(item => item.icon),
      ...TERMINAL_QUICK_COMMANDS.map(item => item.icon),
      ...PROJECT_CASE_STUDIES.flatMap(project => project.architecture.map(node => node.icon)),
    ]

    expect(referencedIcons.length).toBeGreaterThan(20)

    for (const iconName of referencedIcons) {
      expect(PHOSPHOR_ICON_REGISTRY[iconName]).toBeDefined()
    }
  })
})

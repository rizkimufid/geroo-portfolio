import { describe, expect, it } from 'vitest'
import { PHOSPHOR_ICON_REGISTRY } from '~/utils/iconRegistry'
import { CURATED_STACK_ICONS, inferStackIcon } from '~/utils/inferStackIcon'

describe('inferStackIcon & CURATED_STACK_ICONS', () => {
  it('infers matching Phosphor icons from real CV technology names', () => {
    expect(inferStackIcon('PostgreSQL & MySQL', 'backend')).toBe('database')
    expect(inferStackIcon('Web GIS & 3D View', 'frontend')).toBe('globe')
    expect(inferStackIcon('Vue 3 & Nuxt', 'frontend')).toBe('browsers')
    expect(inferStackIcon('ElysiaJS & Bun', 'backend')).toBe('lightning')
    expect(inferStackIcon('Tailwind & PandaCSS', 'frontend')).toBe('layout')
    expect(inferStackIcon('JSON Schema & Dynamic UI', 'frontend')).toBe('package')
    expect(inferStackIcon('Git, GitHub & GitLab', 'infra')).toBe('git-branch')
    expect(inferStackIcon('VitePress, SonarQube & QA', 'infra')).toBe('seal-check')
  })

  it('falls back cleanly by layer for unknown names and validates curated icon list', () => {
    expect(inferStackIcon('Custom Tool', 'frontend')).toBe('browsers')
    expect(inferStackIcon('Custom Tool', 'backend')).toBe('database')
    expect(inferStackIcon('Custom Tool', 'infra')).toBe('cloud-check')

    for (const option of CURATED_STACK_ICONS) {
      expect(PHOSPHOR_ICON_REGISTRY[option.id]).toBeDefined()
    }
  })
})

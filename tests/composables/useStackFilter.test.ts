import { describe, expect, it } from 'vitest'
import { splitAchievementLead } from '~/composables/portfolio/useExperienceSelector'
import { filterProjectsByCategory } from '~/composables/portfolio/useProjectFilter'
import {
  computeFilteredProjects,
  computeStackMatchCounts,
  computeVisibleStackItems,
} from '~/composables/portfolio/useStackFilter'
import { EXPERIENCE_TIMELINE, PROJECT_CASE_STUDIES, STACK_ITEMS } from '~/data'

describe('useStackFilter, useProjectFilter, & useExperienceSelector', () => {
  it('filters visible stack items by architectural layer', () => {
    const allItems = computeVisibleStackItems(STACK_ITEMS, 'all')
    const frontendItems = computeVisibleStackItems(STACK_ITEMS, 'frontend')
    const backendItems = computeVisibleStackItems(STACK_ITEMS, 'backend')
    const infraItems = computeVisibleStackItems(STACK_ITEMS, 'infra')

    expect(allItems.length).toBe(STACK_ITEMS.length)
    expect(frontendItems.length).toBeGreaterThan(backendItems.length)
    expect(frontendItems.every(item => item.layer === 'frontend')).toBe(true)
    expect(backendItems.every(item => item.layer === 'backend')).toBe(true)
    expect(infraItems.every(item => item.layer === 'infra')).toBe(true)
    expect(frontendItems.length + backendItems.length + infraItems.length).toBe(STACK_ITEMS.length)
  })

  it('filters projects locally by category independently of stack matrix', () => {
    const frontendOnly = filterProjectsByCategory(PROJECT_CASE_STUDIES, 'frontend')
    const fullstackOnly = filterProjectsByCategory(PROJECT_CASE_STUDIES, 'fullstack')

    expect(frontendOnly.map(p => p.slug)).toContain('dynamic-form-ecosystem')
    expect(frontendOnly.map(p => p.slug)).toContain('andalas-enterprise-webapp')
    expect(fullstackOnly.map(p => p.slug)).toContain('kotak-pos-system')
  })

  it('verifies exact Skyworx and Andalas CV stack assignments', () => {
    const skyworx = EXPERIENCE_TIMELINE.find(e => e.id === 'exp-skyworx')
    const andalas = EXPERIENCE_TIMELINE.find(e => e.id === 'exp-andalas')

    expect(skyworx?.stackIds).toContain('vue')
    expect(skyworx?.stackIds).toContain('react')
    expect(skyworx?.stackIds).toContain('angular')
    expect(skyworx?.stackIds).toContain('micro-frontend')
    expect(skyworx?.stackIds).toContain('form-builder')
    expect(skyworx?.stackIds).not.toContain('nuxt-next')

    expect(andalas?.stackIds).toContain('react')
    expect(andalas?.stackIds).toContain('gis-3d')
    expect(andalas?.stackIds).not.toContain('angular')

    const elysiaProjects = computeFilteredProjects(
      PROJECT_CASE_STUDIES,
      STACK_ITEMS,
      'all',
      'elysia-bun',
    )
    expect(elysiaProjects.map(p => p.slug)).toContain('kotak-pos-system')

    const counts = computeStackMatchCounts(PROJECT_CASE_STUDIES, STACK_ITEMS)
    expect(counts['vue']).toBe(2)
    expect(counts['react']).toBe(3)
  })

  it('parses bold micro-lead prefixes for scannable experience bullets', () => {
    const parsed = splitAchievementLead('Dynamic Form & Micro Frontend: Mengarsiteki ekosistem form builder.')
    expect(parsed.lead).toBe('Dynamic Form & Micro Frontend')
    expect(parsed.body).toBe('Mengarsiteki ekosistem form builder.')

    const plain = splitAchievementLead('Kalimat biasa tanpa titik dua.')
    expect(plain.lead).toBeNull()
    expect(plain.body).toBe('Kalimat biasa tanpa titik dua.')
  })
})

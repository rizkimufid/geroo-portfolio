import { describe, expect, it } from 'vitest'
import { splitAchievementLead } from '~/composables/portfolio/useExperienceSelector'
import { filterProjectsByCategory, resolveProjectCardLayout } from '~/composables/portfolio/useProjectFilter'
import {
  computeFilteredProjects,
  computeStackMatchCounts,
  computeVisibleStackItems,
} from '~/composables/portfolio/useStackFilter'
import {
  DEFAULT_EXPERIENCE_TIMELINE as EXPERIENCE_TIMELINE,
  DEFAULT_PROJECT_CASE_STUDIES as PROJECT_CASE_STUDIES,
  DEFAULT_STACK_ITEMS as STACK_ITEMS,
} from '~~/shared/data/portfolio'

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

  it('computes balanced 12-column grid spans for both unfiltered and filtered project counts', () => {
    const fourUnfiltered = PROJECT_CASE_STUDIES.slice(0, 4)
    expect(resolveProjectCardLayout(0, 4, false, fourUnfiltered)).toEqual({
      emphasizeFeatured: true,
      colSpanClass: 'lg:col-span-12',
    })
    expect(resolveProjectCardLayout(1, 4, false, fourUnfiltered)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-4',
    })

    const twoFiltered = filterProjectsByCategory(PROJECT_CASE_STUDIES, 'frontend')
    expect(twoFiltered.length).toBe(2)
    expect(resolveProjectCardLayout(0, 2, true, twoFiltered)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-6',
    })
    expect(resolveProjectCardLayout(1, 2, true, twoFiltered)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-6',
    })

    const single = PROJECT_CASE_STUDIES.slice(0, 1)
    expect(resolveProjectCardLayout(0, 1, true, single)).toEqual({
      emphasizeFeatured: true,
      colSpanClass: 'lg:col-span-12',
    })
  })

  it('intersects category filtering with stack layer and tech filters accurately', () => {
    const frontendByCategory = filterProjectsByCategory(PROJECT_CASE_STUDIES, 'frontend')
    const combinedFrontendVue = computeFilteredProjects(
      frontendByCategory,
      STACK_ITEMS,
      'frontend',
      'vue',
    )
    expect(combinedFrontendVue.map(p => p.slug)).toEqual(['dynamic-form-ecosystem'])

    const fullstackByCategory = filterProjectsByCategory(PROJECT_CASE_STUDIES, 'fullstack')
    const combinedFullstackBackend = computeFilteredProjects(
      fullstackByCategory,
      STACK_ITEMS,
      'backend',
      null,
    )
    expect(combinedFullstackBackend.map(p => p.slug)).toContain('kotak-pos-system')
    expect(combinedFullstackBackend.every(p => p.category.toLowerCase().includes('fullstack'))).toBe(true)

    const emptyIntersection = computeFilteredProjects(
      frontendByCategory,
      STACK_ITEMS,
      'all',
      'elysia-bun',
    )
    expect(emptyIntersection).toEqual([])
  })

  it('handles resolveProjectCardLayout differences between hasAnyFilter=true and false', () => {
    const threeProjects = PROJECT_CASE_STUDIES.slice(0, 3)

    expect(resolveProjectCardLayout(0, 3, false, threeProjects)).toEqual({
      emphasizeFeatured: true,
      colSpanClass: 'lg:col-span-12',
    })
    expect(resolveProjectCardLayout(1, 3, false, threeProjects)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-6',
    })

    expect(resolveProjectCardLayout(0, 3, true, threeProjects)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-4',
    })
    expect(resolveProjectCardLayout(2, 3, true, threeProjects)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-4',
    })

    const fourProjects = PROJECT_CASE_STUDIES.slice(0, 4)
    expect(resolveProjectCardLayout(0, 4, true, fourProjects)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-6',
    })
    expect(resolveProjectCardLayout(3, 4, true, fourProjects)).toEqual({
      emphasizeFeatured: false,
      colSpanClass: 'lg:col-span-6',
    })
  })
})

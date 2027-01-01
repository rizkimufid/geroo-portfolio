import { computed, ref } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  splitAchievementLead,
  useExperienceSelector,
} from '~/composables/portfolio/useExperienceSelector'
import { DEFAULT_EXPERIENCE_TIMELINE } from '~~/shared/data/portfolio'
import type { ExperienceItem } from '~~/shared/types/portfolio'

function stubNuxtExperienceGlobals(experiencesList: readonly ExperienceItem[]) {
  const stateStore = new Map<string, ReturnType<typeof ref>>()
  vi.stubGlobal('computed', computed)
  vi.stubGlobal('useState', <T>(key: string, init: () => T) => {
    if (!stateStore.has(key)) {
      stateStore.set(key, ref(init()))
    }
    return stateStore.get(key)!
  })
  vi.stubGlobal('usePortfolioData', () => ({
    experiences: ref(experiencesList),
  }))
}

describe('useExperienceSelector', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('defaults to the first experience item and updates on selectExperience', () => {
    stubNuxtExperienceGlobals(DEFAULT_EXPERIENCE_TIMELINE)

    const {
      selectedExperience,
      selectedExperienceId,
      selectExperience,
    } = useExperienceSelector()

    expect(selectedExperience.value?.id).toBe(DEFAULT_EXPERIENCE_TIMELINE[0]?.id)
    expect(selectedExperienceId.value).toBe(DEFAULT_EXPERIENCE_TIMELINE[0]?.id)

    const secondId = DEFAULT_EXPERIENCE_TIMELINE[1]?.id
    expect(secondId).toBeTruthy()
    selectExperience(secondId!)

    expect(selectedExperienceId.value).toBe(secondId)
    expect(selectedExperience.value?.id).toBe(secondId)
  })

  it('falls back to first experience for unknown id and handles empty timeline', () => {
    stubNuxtExperienceGlobals(DEFAULT_EXPERIENCE_TIMELINE)
    const {
      selectedExperience,
      selectedExperienceId,
      selectExperience,
    } = useExperienceSelector()

    selectExperience('exp-non-existent')
    expect(selectedExperienceId.value).toBe(DEFAULT_EXPERIENCE_TIMELINE[0]?.id)
    expect(selectedExperience.value?.company).toBe(DEFAULT_EXPERIENCE_TIMELINE[0]?.company)

    vi.unstubAllGlobals()
    stubNuxtExperienceGlobals([])
    const emptySelector = useExperienceSelector()
    expect(emptySelector.selectedExperience.value).toBeUndefined()
    expect(emptySelector.selectedExperienceId.value).toBe('')
  })

  it('splits achievement lead prefixes within valid colon bounds', () => {
    expect(
      splitAchievementLead('Micro Frontend Architecture : Integrasi lintas framework.'),
    ).toEqual({
      lead: 'Micro Frontend Architecture',
      body: 'Integrasi lintas framework.',
    })

    expect(
      splitAchievementLead('AB: Terlalu pendek untuk dianggap lead.'),
    ).toEqual({
      lead: null,
      body: 'AB: Terlalu pendek untuk dianggap lead.',
    })

    const longPrefix = 'A'.repeat(45)
    expect(splitAchievementLead(`${longPrefix}: Body text.`)).toEqual({
      lead: null,
      body: `${longPrefix}: Body text.`,
    })
  })
})

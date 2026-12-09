import type { ExperienceItem } from '~~/shared/types/portfolio'

export interface ParsedAchievementBullet {
  readonly lead: string | null
  readonly body: string
}

export function splitAchievementLead(raw: string): ParsedAchievementBullet {
  const colonIdx = raw.indexOf(':')
  if (colonIdx > 2 && colonIdx <= 42) {
    return {
      lead: raw.slice(0, colonIdx).trim(),
      body: raw.slice(colonIdx + 1).trim(),
    }
  }
  return {
    lead: null,
    body: raw.trim(),
  }
}

export function useExperienceSelector() {
  const { experiences } = usePortfolioData()
  const selectedIdState = useState<string>('portfolio:selected-experience-id', () => '')

  const selectedExperience = computed<ExperienceItem | undefined>(() => {
    const list = experiences.value
    if (list.length === 0) {
      return undefined
    }
    return list.find(item => item.id === selectedIdState.value) ?? list[0]
  })

  const selectedExperienceId = computed<string>(
    () => selectedExperience.value?.id ?? '',
  )

  function selectExperience(id: string) {
    selectedIdState.value = id
  }

  return {
    selectedExperience,
    selectedExperienceId,
    selectExperience,
    splitAchievementLead,
  }
}

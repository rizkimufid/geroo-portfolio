import {
  createDefaultPortfolioBundle,
  DEFAULT_EDUCATION_HIGHLIGHTS,
  DEFAULT_PERSONAL_ABOUT,
  NAV_SECTIONS,
} from '~~/shared/data/portfolio'
import type {
  PortfolioContentBundle,
  ProjectCaseStudy,
  StackItem,
} from '~~/shared/types/portfolio'

export function usePortfolioData() {
  const bundle = useState<PortfolioContentBundle>('cms:portfolio-bundle', () =>
    createDefaultPortfolioBundle(),
  )
  const isLoaded = useState<boolean>('cms:portfolio-loaded', () => false)

  const profile = computed(() => bundle.value.profile)
  const personal = computed(() => bundle.value.personal ?? DEFAULT_PERSONAL_ABOUT)
  const stackLayers = computed(() => bundle.value.stackLayers)
  const stackItems = computed(() => bundle.value.stackItems)
  const projects = computed(() => bundle.value.projects)
  const experiences = computed(() => bundle.value.experiences)
  const principles = computed(() => bundle.value.principles)
  const education = computed(() => bundle.value.education ?? DEFAULT_EDUCATION_HIGHLIGHTS)
  const updatedAt = computed(() => bundle.value.updatedAt)

  function applyContentBundle(next: PortfolioContentBundle) {
    bundle.value = next
    isLoaded.value = true
  }

  async function refreshPortfolioContent() {
    try {
      const fresh = await $fetch<PortfolioContentBundle>('/api/cms/portfolio')
      if (fresh && fresh.profile && Array.isArray(fresh.projects)) {
        applyContentBundle(fresh)
      }
    }
    catch {
      // Keep current/default bundle if fetch fails
    }
  }

  async function hydratePortfolioOnInit() {
    const { data } = await useAsyncData<PortfolioContentBundle>(
      'cms:portfolio-initial',
      () => $fetch<PortfolioContentBundle>('/api/cms/portfolio'),
    )

    if (data.value && data.value.profile && Array.isArray(data.value.projects)) {
      applyContentBundle(data.value)
    }
  }

  const featuredProject = computed<ProjectCaseStudy | undefined>(() =>
    projects.value.find(project => project.featured) ?? projects.value[0],
  )

  const secondaryProjects = computed<readonly ProjectCaseStudy[]>(() =>
    projects.value.filter(project => project.slug !== featuredProject.value?.slug),
  )

  function getProjectBySlug(slug: string | null | undefined): ProjectCaseStudy | undefined {
    if (!slug) {
      return undefined
    }
    const normalized = slug.trim().toLowerCase()
    return projects.value.find(project => project.slug.toLowerCase() === normalized)
  }

  function getAdjacentProjects(slug: string): {
    prev: ProjectCaseStudy
    next: ProjectCaseStudy
  } | null {
    const list = projects.value
    const total = list.length
    const index = list.findIndex(project => project.slug === slug)
    if (index === -1 || total === 0) {
      return null
    }
    const prev = list[(index - 1 + total) % total]!
    const next = list[(index + 1) % total]!
    return { prev, next }
  }

  function getStackItemById(id: string | null | undefined): StackItem | undefined {
    if (!id) {
      return undefined
    }
    return stackItems.value.find(item => item.id === id)
  }

  function resolveStackItems(ids: readonly string[]): StackItem[] {
    return ids
      .map(id => stackItems.value.find(item => item.id === id))
      .filter((item): item is StackItem => Boolean(item))
  }

  return {
    bundle: readonly(bundle),
    isLoaded: readonly(isLoaded),
    profile,
    personal,
    navSections: NAV_SECTIONS,
    stackLayers,
    stackItems,
    projects,
    featuredProject,
    secondaryProjects,
    experiences,
    principles,
    education,
    updatedAt,
    applyContentBundle,
    refreshPortfolioContent,
    hydratePortfolioOnInit,
    getProjectBySlug,
    getAdjacentProjects,
    getStackItemById,
    resolveStackItems,
  }
}

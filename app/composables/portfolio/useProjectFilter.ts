import type { AppIconName } from '~~/shared/types/icons'
import type { ProjectCaseStudy } from '~~/shared/types/portfolio'

export type ProjectFilterCategory = 'all' | 'frontend' | 'fullstack'

export interface ProjectFilterTab {
  readonly id: ProjectFilterCategory
  readonly label: string
  readonly icon: AppIconName
}

export const PROJECT_FILTER_TABS: readonly ProjectFilterTab[] = [
  { id: 'all', label: 'Semua', icon: 'folder-notch' },
  { id: 'frontend', label: 'Frontend', icon: 'browsers' },
  { id: 'fullstack', label: 'Fullstack', icon: 'stack' },
] as const

export function filterProjectsByCategory(
  projects: readonly ProjectCaseStudy[],
  category: ProjectFilterCategory,
): ProjectCaseStudy[] {
  if (category === 'all') {
    return [...projects]
  }
  return projects.filter(project =>
    project.category.toLowerCase().includes(category),
  )
}

export function resolveProjectCardLayout(
  index: number,
  total: number,
  hasCategoryFilter: boolean,
  projects: readonly ProjectCaseStudy[],
): { emphasizeFeatured: boolean, colSpanClass: string } {
  const current = projects[index]
  if (!current || total <= 1) {
    return { emphasizeFeatured: true, colSpanClass: 'lg:col-span-12' }
  }

  const firstFeatured = !hasCategoryFilter && Boolean(projects[0]?.featured)
  if (firstFeatured && index === 0) {
    return { emphasizeFeatured: true, colSpanClass: 'lg:col-span-12' }
  }

  const remainingCount = firstFeatured ? total - 1 : total
  const pos = firstFeatured ? index - 1 : index

  if (remainingCount === 1) {
    return { emphasizeFeatured: false, colSpanClass: 'lg:col-span-12' }
  }
  if (remainingCount === 2 || remainingCount === 4) {
    return { emphasizeFeatured: false, colSpanClass: 'lg:col-span-6' }
  }
  if (remainingCount % 3 === 1 && pos === remainingCount - 1) {
    return { emphasizeFeatured: false, colSpanClass: 'lg:col-span-12' }
  }
  if (remainingCount % 3 === 2 && pos >= remainingCount - 2) {
    return { emphasizeFeatured: false, colSpanClass: 'lg:col-span-6' }
  }

  return { emphasizeFeatured: false, colSpanClass: 'lg:col-span-4' }
}

export function useProjectFilter() {
  const { projects } = usePortfolioData()
  const activeCategory = useState<ProjectFilterCategory>(
    'portfolio:project-category',
    () => 'all',
  )

  const filteredProjects = computed(() =>
    filterProjectsByCategory(projects.value, activeCategory.value),
  )

  const hasCategoryFilter = computed(() => activeCategory.value !== 'all')

  function setCategory(category: ProjectFilterCategory) {
    activeCategory.value = category
  }

  function resetCategory() {
    activeCategory.value = 'all'
  }

  return {
    tabs: PROJECT_FILTER_TABS,
    activeCategory: readonly(activeCategory),
    filteredProjects,
    hasCategoryFilter,
    setCategory,
    resetCategory,
  }
}

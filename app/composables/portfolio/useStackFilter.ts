import type { ProjectCaseStudy, StackItem, StackLayer } from '~~/shared/types/portfolio'

export type FilterLayerOption = 'all' | StackLayer

export function computeVisibleStackItems(
  items: readonly StackItem[],
  activeLayer: FilterLayerOption,
): StackItem[] {
  if (activeLayer === 'all') {
    return [...items]
  }
  return items.filter(item => item.layer === activeLayer)
}

export function computeFilteredProjects(
  projects: readonly ProjectCaseStudy[],
  items: readonly StackItem[],
  activeLayer: FilterLayerOption,
  selectedStackId: string | null,
): ProjectCaseStudy[] {
  if (selectedStackId) {
    return projects.filter(project => project.stackIds.includes(selectedStackId))
  }

  if (activeLayer === 'all') {
    return [...projects]
  }

  const layerIds = new Set(
    items.filter(item => item.layer === activeLayer).map(item => item.id),
  )

  return projects.filter(project =>
    project.stackIds.some(stackId => layerIds.has(stackId)),
  )
}

export function computeStackMatchCounts(
  projects: readonly ProjectCaseStudy[],
  items: readonly StackItem[],
): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const item of items) {
    counts[item.id] = projects.filter(project => project.stackIds.includes(item.id)).length
  }
  return counts
}

export function useStackFilter() {
  const { projects, stackItems, stackLayers } = usePortfolioData()
  const activeLayer = useState<FilterLayerOption>('portfolio:active-layer', () => 'all')
  const selectedStackId = useState<string | null>('portfolio:selected-stack', () => null)

  const visibleStackItems = computed(() =>
    computeVisibleStackItems(stackItems.value, activeLayer.value),
  )

  const filteredProjects = computed(() =>
    computeFilteredProjects(
      projects.value,
      stackItems.value,
      activeLayer.value,
      selectedStackId.value,
    ),
  )

  const matchCountByStackId = computed(() =>
    computeStackMatchCounts(projects.value, stackItems.value),
  )

  const selectedStackItem = computed<StackItem | undefined>(() =>
    selectedStackId.value
      ? stackItems.value.find(item => item.id === selectedStackId.value)
      : undefined,
  )

  const activeLayerMeta = computed(() =>
    stackLayers.value.find(layer => layer.id === activeLayer.value) ?? stackLayers.value[0]!,
  )

  const hasActiveFilter = computed<boolean>(() =>
    activeLayer.value !== 'all' || selectedStackId.value !== null,
  )

  const activeFilterLabel = computed<string | null>(() => {
    if (selectedStackItem.value) {
      return selectedStackItem.value.name
    }
    if (activeLayer.value !== 'all') {
      return activeLayerMeta.value.label
    }
    return null
  })

  function setLayer(layer: FilterLayerOption) {
    activeLayer.value = layer
    if (selectedStackItem.value && layer !== 'all' && selectedStackItem.value.layer !== layer) {
      selectedStackId.value = null
    }
  }

  function toggleStack(stackId: string) {
    if (selectedStackId.value === stackId) {
      selectedStackId.value = null
      return
    }
    const target = stackItems.value.find(item => item.id === stackId)
    if (!target) {
      return
    }
    selectedStackId.value = target.id
  }

  function applyFilterQuery(rawQuery: string): { matched: boolean, label: string } {
    const query = rawQuery.trim().toLowerCase()
    if (!query || query === 'clear' || query === 'reset' || query === 'all') {
      resetFilters()
      return { matched: true, label: 'Semua Lapisan' }
    }

    if (query === 'frontend' || query === 'backend' || query === 'infra') {
      selectedStackId.value = null
      activeLayer.value = query
      const meta = stackLayers.value.find(item => item.id === query)
      return { matched: true, label: meta?.label ?? query }
    }

    const found = stackItems.value.find(
      item =>
        item.id.toLowerCase() === query
        || item.name.toLowerCase().includes(query),
    )

    if (found) {
      activeLayer.value = 'all'
      selectedStackId.value = found.id
      return { matched: true, label: found.name }
    }

    return { matched: false, label: rawQuery }
  }

  function resetFilters() {
    activeLayer.value = 'all'
    selectedStackId.value = null
  }

  return {
    activeLayer,
    selectedStackId,
    selectedStackItem,
    activeLayerMeta,
    hasActiveFilter,
    activeFilterLabel,
    visibleStackItems,
    filteredProjects,
    matchCountByStackId,
    setLayer,
    toggleStack,
    applyFilterQuery,
    resetFilters,
  }
}

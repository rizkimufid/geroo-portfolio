import type { ArchitectureNode, ProjectCaseStudy } from '~~/shared/types/portfolio'

export function useProjectInspector() {
  const route = useRoute()
  const router = useRouter()
  const { getProjectBySlug, getAdjacentProjects } = usePortfolioData()
  const selectedArchNodeId = useState<string | null>('portfolio:selected-arch-node', () => null)

  const inspectedSlug = computed<string | null>(() => {
    const raw = route.query.project
    return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null
  })

  const inspectedProject = computed<ProjectCaseStudy | undefined>(() =>
    getProjectBySlug(inspectedSlug.value),
  )

  const isInspectorOpen = computed<boolean>(() => Boolean(inspectedProject.value))

  const activeArchitectureNode = computed<ArchitectureNode | undefined>(() => {
    const nodes = inspectedProject.value?.architecture
    if (!nodes || nodes.length === 0) {
      return undefined
    }
    return nodes.find(node => node.id === selectedArchNodeId.value) ?? nodes[0]
  })

  function openInspector(slug: string): boolean {
    const target = getProjectBySlug(slug)
    if (!target) {
      return false
    }
    selectedArchNodeId.value = target.architecture[0]?.id ?? null
    if (route.path !== '/') {
      void router.push({ path: '/', query: { project: target.slug } })
    }
    else {
      void router.replace({
        query: {
          ...route.query,
          project: target.slug,
        },
      })
    }
    return true
  }

  function closeInspector() {
    if (!route.query.project) {
      return
    }
    const nextQuery = { ...route.query }
    delete nextQuery.project
    void router.replace({ query: nextQuery })
  }

  function inspectAdjacent(direction: 'prev' | 'next') {
    const current = inspectedProject.value
    if (!current) {
      return
    }
    const adjacent = getAdjacentProjects(current.slug)
    if (!adjacent) {
      return
    }
    const target = direction === 'prev' ? adjacent.prev : adjacent.next
    openInspector(target.slug)
  }

  function selectArchitectureNode(nodeId: string) {
    selectedArchNodeId.value = nodeId
  }

  return {
    inspectedSlug,
    inspectedProject,
    isInspectorOpen,
    selectedArchNodeId: readonly(selectedArchNodeId),
    activeArchitectureNode,
    openInspector,
    closeInspector,
    inspectAdjacent,
    selectArchitectureNode,
  }
}

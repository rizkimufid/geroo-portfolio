import { NAV_SECTIONS } from '~~/shared/data/portfolio'
import type { SectionId } from '~~/shared/types/portfolio'

export function useActiveSection() {
  const route = useRoute()
  const router = useRouter()
  const activeSectionId = useState<SectionId>('portfolio:active-section', () => 'hero')

  function setActiveSection(id: SectionId) {
    activeSectionId.value = id
  }

  async function navigateToSection(id: SectionId) {
    activeSectionId.value = id

    if (route.path !== '/') {
      await router.push({ path: '/', hash: `#${id}` })
      return
    }

    if (import.meta.client) {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  function observePageSections() {
    let observer: IntersectionObserver | null = null

    function disconnectObserver() {
      if (observer) {
        observer.disconnect()
        observer = null
      }
    }

    onMounted(() => {
      if (typeof IntersectionObserver === 'undefined') {
        return
      }

      const validIds = new Set<string>(NAV_SECTIONS.map(section => section.id))

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter(entry => entry.isIntersecting && validIds.has(entry.target.id))
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

          const topEntry = visible[0]
          if (topEntry) {
            activeSectionId.value = topEntry.target.id as SectionId
          }
        },
        {
          rootMargin: '-18% 0px -55% 0px',
          threshold: [0.15, 0.35, 0.6],
        },
      )

      for (const section of NAV_SECTIONS) {
        const el = document.getElementById(section.id)
        if (el) {
          observer.observe(el)
        }
      }
    })

    onScopeDispose(disconnectObserver)
  }

  return {
    activeSectionId: readonly(activeSectionId),
    setActiveSection,
    navigateToSection,
    observePageSections,
  }
}

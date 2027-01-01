import { NAV_SECTIONS } from '~~/shared/data/portfolio'
import type { SectionId } from '~~/shared/types/portfolio'

let navUnlockTimer: ReturnType<typeof setTimeout> | null = null
let cancelScrollListeners: (() => void) | null = null

export function useActiveSection() {
  const route = useRoute()
  const router = useRouter()
  const activeSectionId = useState<SectionId>('portfolio:active-section', () => 'hero')
  const isNavLocked = useState<boolean>('portfolio:nav-scroll-lock', () => false)

  function clearNavLock() {
    if (navUnlockTimer) {
      clearTimeout(navUnlockTimer)
      navUnlockTimer = null
    }
    cancelScrollListeners?.()
    cancelScrollListeners = null
    isNavLocked.value = false
  }

  function lockNavDuringSmoothScroll() {
    if (!import.meta.client) {
      return
    }
    clearNavLock()
    isNavLocked.value = true

    const onUserInterrupt = () => {
      clearNavLock()
    }
    const onScrollEnd = () => {
      clearNavLock()
    }

    window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true })
    window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true })
    window.addEventListener('scrollend', onScrollEnd, { passive: true, once: true })

    cancelScrollListeners = () => {
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchstart', onUserInterrupt)
      window.removeEventListener('scrollend', onScrollEnd)
    }

    // Safety cap so lock never gets stuck if scrollend is unsupported or no scroll happens
    navUnlockTimer = setTimeout(clearNavLock, 1800)
  }

  function setActiveSection(id: SectionId) {
    activeSectionId.value = id
  }

  function navigateToSection(id: SectionId | 'stack' | 'philosophy') {
    if (id === 'about') {
      clearNavLock()
      activeSectionId.value = 'about'
      return router.push('/about')
    }

    if (id === 'articles') {
      clearNavLock()
      activeSectionId.value = 'articles'
      return router.push('/articles')
    }

    const resolvedSection: SectionId = id === 'stack'
      ? 'projects'
      : id === 'philosophy'
        ? 'about'
        : id

    activeSectionId.value = resolvedSection

    if (id === 'philosophy') {
      clearNavLock()
      return router.push('/about')
    }

    if (route.path !== '/') {
      clearNavLock()
      return router.push({ path: '/', hash: `#${id}` })
    }

    if (import.meta.client) {
      const element = document.getElementById(id) ?? document.getElementById(resolvedSection)
      if (element) {
        const prefersReduced = typeof window.matchMedia === 'function'
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (!prefersReduced) {
          lockNavDuringSmoothScroll()
        }

        // If GSAP ScrollTrigger pinned this section inside a `.pin-spacer`,
        // scroll to the spacer's top (minus the 72px sticky header) so we always land on chapter 01.
        const pinSpacer = element.parentElement?.classList.contains('pin-spacer')
          ? element.parentElement
          : null

        if (pinSpacer) {
          const targetTop = Math.max(0, pinSpacer.getBoundingClientRect().top + window.scrollY - 72)
          window.scrollTo({
            top: targetTop,
            behavior: prefersReduced ? 'auto' : 'smooth',
          })
          return
        }

        element.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        })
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

      const validIds = new Set<string>(
        NAV_SECTIONS
          .filter(section => section.id !== 'about' && section.id !== 'articles')
          .map(section => section.id),
      )

      observer = new IntersectionObserver(
        (entries) => {
          // Ignore intermediate sections while a clicked nav link is smooth-scrolling
          if (isNavLocked.value) {
            return
          }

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

    onScopeDispose(() => {
      disconnectObserver()
      clearNavLock()
    })
  }

  return {
    activeSectionId: readonly(activeSectionId),
    setActiveSection,
    navigateToSection,
    observePageSections,
  }
}

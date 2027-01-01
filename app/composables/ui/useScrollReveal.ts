export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  function markRevealed(el: HTMLElement) {
    el.setAttribute('data-reveal', 'visible')
    el.setAttribute('data-revealed', 'true')
  }

  function initScrollReveal(root?: HTMLElement | null) {
    if (!import.meta.client) {
      return
    }

    const targets = (root ?? document).querySelectorAll<HTMLElement>('[data-reveal]')
    if (!targets.length) {
      return
    }

    const prefersReduced = typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      for (const el of targets) {
        markRevealed(el)
      }
      return
    }

    observer?.disconnect()
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            markRevealed(entry.target as HTMLElement)
            observer?.unobserve(entry.target)
          }
        }
      },
      {
        rootMargin: '0px 0px 40px 0px',
        threshold: 0.01,
      },
    )

    const viewportBottom = window.innerHeight + 40
    for (const el of targets) {
      if (el.getAttribute('data-revealed') === 'true' || el.getAttribute('data-reveal') === 'visible') {
        markRevealed(el)
        continue
      }

      const rect = el.getBoundingClientRect()
      if (rect.top < viewportBottom) {
        markRevealed(el)
      }
      else {
        observer.observe(el)
      }
    }
  }

  onMounted(() => {
    nextTick(() => {
      initScrollReveal()
    })
  })

  onScopeDispose(() => {
    observer?.disconnect()
    observer = null
  })

  return {
    initScrollReveal,
  }
}

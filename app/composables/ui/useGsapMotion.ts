import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'
import { STAGE_SHAPES } from '~/utils/shapePaths'

type RevealDirection = 'up' | 'left' | 'right' | 'scale'

function getRevealFromVars(direction: RevealDirection) {
  switch (direction) {
    case 'left':
      return { x: -40, y: 0, scale: 1, opacity: 0 }
    case 'right':
      return { x: 40, y: 0, scale: 1, opacity: 0 }
    case 'scale':
      return { x: 0, y: 24, scale: 0.92, opacity: 0 }
    case 'up':
    default:
      return { x: 0, y: 36, scale: 1, opacity: 0 }
  }
}

export function useGsapMotion(options?: { autoInit?: boolean }) {
  const autoInit = options?.autoInit ?? true
  let ctx: { revert: () => void } | null = null
  let gsapRef: typeof import('gsap').gsap | null = null
  const cleanupFns: Array<() => void> = []

  function forceVisible(el: HTMLElement) {
    el.setAttribute('data-reveal', 'visible')
    el.setAttribute('data-revealed', 'true')
    el.style.opacity = '1'
    el.style.transform = 'none'
    el.style.clipPath = 'none'
  }

  function runCleanup() {
    for (const fn of cleanupFns.splice(0)) {
      fn()
    }
    ctx?.revert()
    ctx = null
  }

  async function initPageMotion() {
    if (!import.meta.client) {
      return
    }

    const studio = await loadGsapStudio()
    if (!studio) {
      return
    }

    const { gsap, ScrollTrigger } = studio
    gsapRef = gsap

    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const gsapRevealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-reveal]'))
    const gsapItems = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-item]'))
    const curtainEls = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-curtain]'))

    if (isReducedMotionPreferred()) {
      for (const el of [...revealEls, ...gsapRevealEls, ...gsapItems, ...curtainEls]) {
        forceVisible(el)
      }
      return
    }

    runCleanup()
    ctx = gsap.context(() => {
      // 1. Hairline reading progress bar scrubbed with scroll
      const progressBar = document.querySelector<HTMLElement>('[data-gsap-progress]')
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' })
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.12,
          },
        })
      }

      // 2. Hero entrance choreography (text + visual deck)
      const heroItems = gsap.utils.toArray<HTMLElement>('[data-gsap-hero]')
      const heroVisual = document.querySelector<HTMLElement>('[data-gsap-hero-visual]')
      if (heroItems.length || heroVisual) {
        const heroTl = gsap.timeline({ defaults: { ease: 'studioSnap' } })
        if (heroItems.length) {
          heroTl.fromTo(
            heroItems,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
          )
        }
        if (heroVisual) {
          heroTl.fromTo(
            heroVisual,
            { y: 42, scale: 0.92, rotation: -2, opacity: 0 },
            {
              y: 0,
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 0.92,
              clearProps: 'transform,opacity',
            },
            heroItems.length ? '-=0.58' : 0,
          )
        }
      }

      // 3. Scroll-linked hero depth choreography (scrubbed fade + drift + deck fan-out)
      const heroSection = document.querySelector<HTMLElement>('#hero')
      if (heroSection) {
        const heroTextWrap = heroSection.querySelector<HTMLElement>('[data-gsap-hero-scrub]')
        if (heroTextWrap) {
          gsap.to(heroTextWrap, {
            y: -48,
            opacity: 0.55,
            scale: 0.98,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.35,
            },
          })
        }

        const deckCards = gsap.utils.toArray<HTMLElement>('[data-gsap-deck-card]', heroSection)
        if (deckCards.length) {
          deckCards.forEach((card, i) => {
            const spreadX = (i - (deckCards.length - 1) / 2) * 34
            const spreadRot = (i - (deckCards.length - 1) / 2) * 6.5
            gsap.to(card, {
              x: spreadX,
              y: i * -18 - 16,
              rotation: spreadRot,
              ease: 'none',
              scrollTrigger: {
                trigger: heroSection,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.45,
              },
            })
          })
        }
      }

      // 4. Gentle continuous ambient float for signature hero visual
      const floatTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-float]')
      for (const el of floatTargets) {
        gsap.to(el, {
          y: -12,
          rotation: 1,
          duration: 3.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      }

      // 5. Scroll-scrubbed horizontal kinetic marquee tracks
      const marqueeTracks = gsap.utils.toArray<HTMLElement>('[data-gsap-marquee]')
      for (const track of marqueeTracks) {
        const dir = track.dataset.gsapMarquee === 'right' ? 1 : -1
        const distance = Number(track.dataset.gsapMarqueeDistance) || 260
        const fromX = dir < 0 ? 40 : -distance
        const toX = dir < 0 ? -distance : 40

        gsap.fromTo(
          track,
          { x: fromX },
          {
            x: toX,
            ease: 'none',
            scrollTrigger: {
              trigger: track.closest('section, div') ?? track,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          },
        )
      }

      // 6. Scroll-scrubbed rotating geometric motion accents
      const spinTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-spin-scrub]')
      for (const el of spinTargets) {
        const deg = Number(el.dataset.gsapSpinScrub) || 120
        gsap.to(el, {
          rotation: deg,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section, header') ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.35,
          },
        })
      }

      // 7. Scroll-scrubbed line/rule draw ([data-gsap-draw])
      const drawTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-draw]')
      for (const el of drawTargets) {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') ?? el,
              start: 'top 85%',
              end: 'top 35%',
              scrub: 0.35,
            },
          },
        )
      }

      // 8. Declarative DrawSVG scroll strokes ([data-gsap-draw-svg])
      const drawSvgTargets = gsap.utils.toArray<SVGGeometryElement>('[data-gsap-draw-svg]')
      for (const el of drawSvgTargets) {
        gsap.fromTo(
          el,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section, header') ?? el,
              start: 'top 85%',
              end: 'center 45%',
              scrub: 0.4,
            },
          },
        )
      }

      // 9. Declarative MorphSVG scroll targets ([data-gsap-morph-to="squircle|star4|hexagon|circle"])
      const morphTargets = gsap.utils.toArray<SVGPathElement>('[data-gsap-morph-to]')
      for (const el of morphTargets) {
        const targetKey = el.dataset.gsapMorphTo as keyof typeof STAGE_SHAPES | undefined
        const targetPath = targetKey ? STAGE_SHAPES[targetKey] : undefined
        if (!targetPath) {
          continue
        }
        gsap.to(el, {
          morphSVG: targetPath,
          ease: 'studioFlow',
          scrollTrigger: {
            trigger: el.closest('section') ?? el,
            start: 'top 82%',
            end: 'center 40%',
            scrub: 0.45,
          },
        })
      }

      // 10. Scroll-scrubbed parallax elements (depth on scroll)
      const parallaxTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-parallax]')
      for (const el of parallaxTargets) {
        const rawOffset = Number(el.dataset.gsapParallax)
        const offset = Number.isFinite(rawOffset) && rawOffset !== 0 ? rawOffset : -36
        const triggerEl = (el.closest('section, header') ?? el) as HTMLElement

        gsap.fromTo(
          el,
          { y: -offset * 0.4 },
          {
            y: offset,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.45,
            },
          },
        )
      }

      // 11. Clip-path curtain wipe reveals ([data-gsap-curtain])
      for (const el of curtainEls) {
        const isInitiallyVisible = el.getBoundingClientRect().top < window.innerHeight * 0.92
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 100% 0% 0%)', scale: 1.04 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.9,
            ease: 'power3.inOut',
            clearProps: 'clipPath,transform',
            scrollTrigger: isInitiallyVisible
              ? undefined
              : {
                  trigger: el,
                  start: 'top 86%',
                  once: true,
                },
          },
        )
      }

      // 12. Directional scroll-triggered reveals ([data-gsap-reveal="up|left|right|scale"])
      for (const el of gsapRevealEls) {
        const rawDir = el.dataset.gsapReveal as RevealDirection | '' | undefined
        const direction: RevealDirection
          = rawDir === 'left' || rawDir === 'right' || rawDir === 'scale' ? rawDir : 'up'
        const fromVars = getRevealFromVars(direction)
        const isInitiallyVisible = el.getBoundingClientRect().top < window.innerHeight * 0.92

        gsap.fromTo(
          el,
          fromVars,
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            ease: 'studioSnap',
            clearProps: 'transform,opacity',
            scrollTrigger: isInitiallyVisible
              ? undefined
              : {
                  trigger: el,
                  start: 'top 88%',
                  once: true,
                },
          },
        )
      }

      // 13. Staggered child groups ([data-gsap-stagger] -> [data-gsap-item])
      const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-gsap-stagger]')
      for (const group of staggerGroups) {
        const items = Array.from(group.querySelectorAll<HTMLElement>('[data-gsap-item]'))
        if (!items.length) {
          continue
        }
        const isInitiallyVisible = group.getBoundingClientRect().top < window.innerHeight * 0.92

        gsap.fromTo(
          items,
          { y: 26, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.64,
            ease: 'studioSnap',
            stagger: { amount: Math.min(items.length * 0.065, 0.45), from: 'start' },
            clearProps: 'transform,opacity',
            scrollTrigger: isInitiallyVisible
              ? undefined
              : {
                  trigger: group,
                  start: 'top 88%',
                  once: true,
                },
          },
        )
      }

      // 14. Standard [data-reveal] elements grouped by section
      const groups = new Map<HTMLElement, HTMLElement[]>()
      for (const el of revealEls) {
        const groupRoot = (el.closest('section') ?? document.body) as HTMLElement
        const list = groups.get(groupRoot) ?? []
        list.push(el)
        groups.set(groupRoot, list)
      }

      for (const [sectionEl, items] of groups.entries()) {
        for (const item of items) {
          item.style.transition = 'none'
        }

        const isInitiallyVisible = sectionEl.getBoundingClientRect().top < window.innerHeight * 0.92
        if (isInitiallyVisible) {
          for (const item of items) {
            item.setAttribute('data-reveal', 'visible')
            item.setAttribute('data-revealed', 'true')
          }
          gsap.fromTo(
            items,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'studioSnap',
              stagger: 0.07,
              clearProps: 'transform,opacity,transition',
            },
          )
        }
        else {
          gsap.fromTo(
            items,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: 'studioSnap',
              stagger: 0.075,
              clearProps: 'transform,opacity,transition',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top 86%',
                once: true,
                onEnter: () => {
                  for (const item of items) {
                    item.setAttribute('data-reveal', 'visible')
                    item.setAttribute('data-revealed', 'true')
                  }
                },
              },
            },
          )
        }
      }

      // 15. Smooth metric counters
      const counters = gsap.utils.toArray<HTMLElement>('[data-gsap-count]')
      for (const counter of counters) {
        const raw = counter.dataset.gsapCount ?? counter.textContent?.trim() ?? ''
        const match = raw.match(/^([^\d]*)(\d+)(.*)$/)
        if (!match) {
          continue
        }
        const prefix = match[1] ?? ''
        const targetVal = Number(match[2])
        const suffix = match[3] ?? ''
        const proxy = { val: 0 }

        gsap.to(proxy, {
          val: targetVal,
          duration: 1.15,
          ease: 'studioSnap',
          delay: 0.1,
          onUpdate: () => {
            counter.textContent = `${prefix}${Math.round(proxy.val)}${suffix}`
          },
          scrollTrigger: {
            trigger: counter,
            start: 'top 92%',
            once: true,
          },
        })
      }

      ScrollTrigger.refresh()
    })

    // 16. Interactive cursor-reactive magnetic pull ([data-gsap-magnetic])
    const magneticEls = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-magnetic]'))
    for (const el of magneticEls) {
      const strength = Number(el.dataset.gsapMagnetic) || 0.28
      const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })

      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') {
          return
        }
        const rect = el.getBoundingClientRect()
        const dx = (event.clientX - (rect.left + rect.width / 2)) * strength
        const dy = (event.clientY - (rect.top + rect.height / 2)) * strength
        xTo(dx)
        yTo(dy)
      }
      const onLeave = () => {
        xTo(0)
        yTo(0)
      }

      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      cleanupFns.push(() => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      })
    }

    // 17. Interactive 3D perspective tilt ([data-gsap-tilt])
    const tiltEls = Array.from(document.querySelectorAll<HTMLElement>('[data-gsap-tilt]'))
    for (const el of tiltEls) {
      const maxDeg = Number(el.dataset.gsapTilt) || 5
      gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' })
      const rxTo = gsap.quickTo(el, 'rotationX', { duration: 0.4, ease: 'power3.out' })
      const ryTo = gsap.quickTo(el, 'rotationY', { duration: 0.4, ease: 'power3.out' })

      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') {
          return
        }
        const rect = el.getBoundingClientRect()
        const px = (event.clientX - rect.left) / rect.width - 0.5
        const py = (event.clientY - rect.top) / rect.height - 0.5
        ryTo(px * maxDeg * 2)
        rxTo(-py * maxDeg * 2)
      }
      const onLeave = () => {
        rxTo(0)
        ryTo(0)
      }

      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      cleanupFns.push(() => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      })
    }
  }

  async function animateDynamicItems(elements: HTMLElement[] | NodeListOf<HTMLElement> | null | undefined) {
    if (!import.meta.client || !elements || isReducedMotionPreferred()) {
      return
    }
    const list = Array.from(elements)
    if (!list.length) {
      return
    }
    for (const el of list) {
      el.setAttribute('data-reveal', 'visible')
      el.setAttribute('data-revealed', 'true')
      el.style.transition = 'none'
    }
    if (!gsapRef) {
      const studio = await loadGsapStudio()
      if (!studio) {
        return
      }
      gsapRef = studio.gsap
    }
    gsapRef.fromTo(
      list,
      { y: 22, scale: 0.97, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.55,
        ease: 'studioSnap',
        stagger: 0.06,
        clearProps: 'transform,opacity,transition',
      },
    )
  }

  onMounted(() => {
    if (!autoInit) {
      return
    }
    nextTick(() => {
      void initPageMotion()
    })
  })

  onScopeDispose(() => {
    runCleanup()
    gsapRef = null
  })

  return {
    initPageMotion,
    animateDynamicItems,
  }
}

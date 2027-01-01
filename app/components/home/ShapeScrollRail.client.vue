<script setup lang="ts">
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'
import { RAIL_MARKER_SHAPES } from '~/utils/shapePaths'

const guidePathRef = ref<SVGPathElement | null>(null)
const pathRef = ref<SVGPathElement | null>(null)
const markerWrapRef = ref<SVGGElement | null>(null)
const markerPathRef = ref<SVGPathElement | null>(null)

let ctx: { revert: () => void } | null = null

async function initRail() {
  if (!import.meta.client || !guidePathRef.value || !pathRef.value || !markerWrapRef.value || !markerPathRef.value) {
    return
  }
  if (isReducedMotionPreferred()) {
    return
  }

  const studio = await loadGsapStudio()
  if (!studio || !guidePathRef.value || !pathRef.value || !markerWrapRef.value || !markerPathRef.value) {
    return
  }

  const { gsap } = studio
  ctx = gsap.context(() => {
    gsap.set(pathRef.value!, { drawSVG: '0%' })
    gsap.set(markerPathRef.value!, { transformOrigin: '12px 12px' })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
      },
    })

    // Draw the vertical S-curve spine synced 1:1 with total page scroll
    tl.to(pathRef.value!, {
      drawSVG: '100%',
      duration: 3,
      ease: 'none',
    }, 0)

    // Move the marker along the full static guide path
    tl.to(markerWrapRef.value!, {
      motionPath: {
        path: guidePathRef.value!,
        align: guidePathRef.value!,
        alignOrigin: [0.5, 0.5],
      },
      duration: 3,
      ease: 'none',
    }, 0)

    // Morph marker geometry across scroll segments
    tl.to(markerPathRef.value!, {
      morphSVG: RAIL_MARKER_SHAPES.diamond,
      rotation: 90,
      duration: 1,
      ease: 'studioFlow',
    }, 0)
    tl.to(markerPathRef.value!, {
      morphSVG: RAIL_MARKER_SHAPES.squircle,
      rotation: 180,
      duration: 1,
      ease: 'studioFlow',
    }, 1)
    tl.to(markerPathRef.value!, {
      morphSVG: RAIL_MARKER_SHAPES.star4,
      rotation: 270,
      duration: 1,
      ease: 'studioFlow',
    }, 2)
  })
}

onMounted(() => {
  nextTick(() => {
    void initRail()
  })
})

onScopeDispose(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed top-1/2 right-3 z-30 hidden h-[60dvh] w-10 -translate-y-1/2 xl:block"
  >
    <svg
      viewBox="0 0 40 420"
      class="size-full overflow-visible"
    >
      <!-- Subtle guide track -->
      <path
        ref="guidePathRef"
        d="M 20 12 C 32 76 8 140 20 210 C 32 280 8 344 20 408"
        fill="none"
        stroke="var(--color-line-strong)"
        stroke-width="1.5"
        stroke-linecap="round"
        opacity="0.35"
      />

      <!-- Scroll-drawn accent spine -->
      <path
        ref="pathRef"
        d="M 20 12 C 32 76 8 140 20 210 C 32 280 8 344 20 408"
        fill="none"
        stroke="var(--color-accent)"
        stroke-width="2"
        stroke-linecap="round"
      />

      <!-- Morphing marker traveling along the curve -->
      <g ref="markerWrapRef">
        <g transform="translate(-12 -12)">
          <path
            ref="markerPathRef"
            :d="RAIL_MARKER_SHAPES.circle"
            fill="var(--color-accent)"
            stroke="var(--color-paper)"
            stroke-width="2.5"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

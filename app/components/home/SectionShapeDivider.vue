<script setup lang="ts">
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'
import { DIVIDER_PATHS } from '~/utils/shapePaths'

const props = withDefaults(
  defineProps<{
    variant?: 'arc' | 'wave' | 'notch'
    fromClass?: string
    toFill?: string
  }>(),
  {
    variant: 'arc',
    fromClass: 'bg-paper',
    toFill: 'var(--color-surface-sunken)',
  },
)

const rootRef = ref<HTMLElement | null>(null)
const pathRef = ref<SVGPathElement | null>(null)

const pathPair = computed(() => {
  switch (props.variant) {
    case 'wave':
      return { start: DIVIDER_PATHS.waveStart, end: DIVIDER_PATHS.waveEnd }
    case 'notch':
      return { start: DIVIDER_PATHS.notchStart, end: DIVIDER_PATHS.notchEnd }
    case 'arc':
    default:
      return { start: DIVIDER_PATHS.arcStart, end: DIVIDER_PATHS.arcEnd }
  }
})

let ctx: { revert: () => void } | null = null

async function initDivider() {
  if (!import.meta.client || !rootRef.value || !pathRef.value || isReducedMotionPreferred()) {
    return
  }

  const studio = await loadGsapStudio()
  if (!studio || !rootRef.value || !pathRef.value) {
    return
  }

  const { gsap } = studio
  ctx = gsap.context(() => {
    gsap.fromTo(
      pathRef.value!,
      { morphSVG: pathPair.value.start },
      {
        morphSVG: pathPair.value.end,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.value!,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      },
    )
  })
}

onMounted(() => {
  nextTick(() => {
    void initDivider()
  })
})

onScopeDispose(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <div
    ref="rootRef"
    aria-hidden="true"
    class="relative -mb-px h-14 w-full overflow-hidden sm:h-20 lg:h-24"
    :class="props.fromClass"
  >
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      class="block size-full"
    >
      <path
        ref="pathRef"
        :d="pathPair.start"
        :fill="props.toFill"
      />
    </svg>
  </div>
</template>

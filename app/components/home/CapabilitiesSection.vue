<script setup lang="ts">
import type { AppIconName } from '~~/shared/types/icons'
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'
import { ICON_FRAME_SHAPES } from '~/utils/shapePaths'

const { copy } = useLocale()

const capabilities = computed<{
  icon: AppIconName
  title: string
  desc: string
  tag: string
  restShape: string
  hoverShape: string
}[]>(() => [
  {
    icon: 'package',
    title: copy.value.capabilities.items.formsTitle,
    desc: copy.value.capabilities.items.formsDesc,
    tag: copy.value.capabilities.items.formsTag,
    restShape: ICON_FRAME_SHAPES.circle,
    hoverShape: ICON_FRAME_SHAPES.squircle,
  },
  {
    icon: 'stack',
    title: copy.value.capabilities.items.mfeTitle,
    desc: copy.value.capabilities.items.mfeDesc,
    tag: copy.value.capabilities.items.mfeTag,
    restShape: ICON_FRAME_SHAPES.squircle,
    hoverShape: ICON_FRAME_SHAPES.diamond,
  },
  {
    icon: 'lightning',
    title: copy.value.capabilities.items.fullstackTitle,
    desc: copy.value.capabilities.items.fullstackDesc,
    tag: copy.value.capabilities.items.fullstackTag,
    restShape: ICON_FRAME_SHAPES.circle,
    hoverShape: ICON_FRAME_SHAPES.hex,
  },
])

let gsapInstance: typeof import('gsap').gsap | null = null

onMounted(() => {
  void loadGsapStudio().then((studio) => {
    gsapInstance = studio?.gsap ?? null
  })
})

function onCardEnter(event: PointerEvent, idx: number) {
  if (!gsapInstance || isReducedMotionPreferred()) {
    return
  }
  const card = event.currentTarget as HTMLElement | null
  const shape = card?.querySelector<SVGPathElement>('[data-cap-shape]')
  const corner = card?.querySelector<SVGPathElement>('[data-cap-corner]')
  const item = capabilities.value[idx]
  if (shape && item) {
    gsapInstance.to(shape, {
      morphSVG: item.hoverShape,
      rotation: 20,
      scale: 1.08,
      transformOrigin: '32px 32px',
      duration: 0.45,
      ease: 'studioPop',
    })
  }
  if (corner) {
    gsapInstance.to(corner, {
      drawSVG: '100%',
      duration: 0.48,
      ease: 'studioSnap',
    })
  }
}

function onCardLeave(event: PointerEvent, idx: number) {
  if (!gsapInstance || isReducedMotionPreferred()) {
    return
  }
  const card = event.currentTarget as HTMLElement | null
  const shape = card?.querySelector<SVGPathElement>('[data-cap-shape]')
  const corner = card?.querySelector<SVGPathElement>('[data-cap-corner]')
  const item = capabilities.value[idx]
  if (shape && item) {
    gsapInstance.to(shape, {
      morphSVG: item.restShape,
      rotation: 0,
      scale: 1,
      transformOrigin: '32px 32px',
      duration: 0.42,
      ease: 'studioFlow',
    })
  }
  if (corner) {
    gsapInstance.to(corner, {
      drawSVG: '0%',
      duration: 0.35,
      ease: 'power2.out',
    })
  }
}
</script>

<template>
  <section
    aria-labelledby="capabilities-heading"
    class="border-t border-line py-16 sm:py-20"
  >
    <div class="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
      <div
        data-gsap-reveal="up"
        class="max-w-2xl space-y-2"
      >
        <p class="text-sm font-semibold text-accent">
          {{ copy.capabilities.eyebrow }}
        </p>
        <h2
          id="capabilities-heading"
          class="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-4xl"
        >
          {{ copy.capabilities.heading }}
        </h2>
      </div>

      <div
        data-gsap-stagger
        class="grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        <BaseCard
          v-for="(item, idx) in capabilities"
          :key="item.title"
          data-gsap-item
          interactive
          padding="lg"
          class="relative flex flex-col justify-between gap-6 overflow-hidden"
          @pointerenter="onCardEnter($event, idx)"
          @pointerleave="onCardLeave($event, idx)"
        >
          <!-- Corner DrawSVG geometric stroke drawn on hover -->
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            class="pointer-events-none absolute top-0 right-0 size-20 overflow-visible"
          >
            <path
              data-cap-corner
              d="M 16 0 L 80 0 L 80 64"
              fill="none"
              stroke="var(--color-accent)"
              stroke-width="2.5"
              stroke-linecap="round"
              style="stroke-dasharray: 0 200;"
            />
          </svg>

          <div class="space-y-4">
            <!-- Morphing SVG Icon Frame -->
            <div class="relative inline-flex size-14 items-center justify-center text-accent">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                class="absolute inset-0 size-full overflow-visible"
              >
                <path
                  data-cap-shape
                  :d="item.restShape"
                  fill="var(--color-accent-soft)"
                />
              </svg>
              <AppIcon
                :name="item.icon"
                :active="true"
                :size="20"
                class="relative z-10"
              />
            </div>

            <h3 class="font-heading text-xl font-bold leading-snug text-ink">
              {{ item.title }}
            </h3>
            <p class="text-sm leading-relaxed text-ink-secondary">
              {{ item.desc }}
            </p>
          </div>

          <div>
            <BaseBadge tone="neutral">
              {{ item.tag }}
            </BaseBadge>
          </div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

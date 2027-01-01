<script setup lang="ts">
import type { ProjectMedia } from '~~/shared/types/portfolio'

const props = withDefaults(
  defineProps<{
    media: ProjectMedia
    title: string
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const videoRef = ref<HTMLVideoElement | null>(null)
const isPaused = ref<boolean>(true)
const userPaused = ref<boolean>(false)
const prefersReducedMotion = ref<boolean>(false)

let observer: IntersectionObserver | null = null
let motionMediaQuery: MediaQueryList | null = null

function teardownObserver() {
  observer?.disconnect()
  observer = null
}

function setupObserver(el: HTMLVideoElement) {
  teardownObserver()
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry || !videoRef.value) {
          return
        }
        if (entry.isIntersecting) {
          if (!userPaused.value && !prefersReducedMotion.value && videoRef.value.paused) {
            void videoRef.value.play().catch(() => {})
          }
        }
        else if (!videoRef.value.paused) {
          videoRef.value.pause()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
  }
  else if (!userPaused.value) {
    void el.play().catch(() => {})
  }
}

function handleReducedMotionChange(event: MediaQueryListEvent) {
  prefersReducedMotion.value = event.matches
  const el = videoRef.value
  if (!el) {
    return
  }
  if (event.matches) {
    teardownObserver()
    el.pause()
    isPaused.value = true
  }
  else {
    setupObserver(el)
  }
}

function toggleVideoPlayback() {
  const el = videoRef.value
  if (!el) {
    return
  }
  if (el.paused) {
    userPaused.value = false
    void el.play().catch(() => {})
    isPaused.value = false
  }
  else {
    userPaused.value = true
    el.pause()
    isPaused.value = true
  }
}

onMounted(() => {
  if (props.media.type !== 'video') {
    return
  }
  const el = videoRef.value
  if (!el) {
    return
  }

  if (typeof window.matchMedia === 'function') {
    motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = motionMediaQuery.matches
    motionMediaQuery.addEventListener('change', handleReducedMotionChange)
  }

  if (prefersReducedMotion.value) {
    el.pause()
    isPaused.value = true
    return
  }

  setupObserver(el)
})

onScopeDispose(() => {
  teardownObserver()
  motionMediaQuery?.removeEventListener('change', handleReducedMotionChange)
  motionMediaQuery = null
})

const badgeLabel = computed(() => {
  if (props.media.type === 'video') {
    return 'VIDEO'
  }
  if (props.media.type === 'gif') {
    return 'GIF'
  }
  return 'PREVIEW'
})
</script>

<template>
  <figure class="space-y-2">
    <div class="group/media relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-surface-sunken">
      <video
        v-if="props.media.type === 'video'"
        ref="videoRef"
        :src="props.media.src"
        :poster="props.media.poster"
        muted
        loop
        playsinline
        preload="metadata"
        class="size-full object-cover"
        @pause="isPaused = true"
        @play="isPaused = false"
      />

      <img
        v-else
        :src="props.media.src"
        :alt="props.media.alt || props.title"
        loading="lazy"
        class="size-full object-cover transition-transform duration-500 ease-expo group-hover/media:scale-[1.02]"
      >

      <div class="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/92 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-xs">
        <AppIcon
          :name="props.media.type === 'video' ? 'film-strip' : 'image'"
          :active="true"
          :size="13"
          class="text-accent"
        />
        <span>{{ badgeLabel }}</span>
      </div>

      <button
        v-if="props.media.type === 'video'"
        type="button"
        :aria-label="isPaused ? 'Putar video preview' : 'Jeda video preview'"
        class="absolute right-3 bottom-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-paper/92 text-ink backdrop-blur-xs transition-colors hover:border-accent hover:text-accent"
        @click.stop="toggleVideoPlayback"
      >
        <AppIcon
          :name="isPaused ? 'play' : 'pause'"
          :active="!isPaused"
          :size="16"
        />
      </button>
    </div>

    <figcaption
      v-if="props.media.caption && !props.compact"
      class="text-xs font-medium text-ink-muted"
    >
      {{ props.media.caption }}
    </figcaption>
  </figure>
</template>

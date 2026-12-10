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

function toggleVideoPlayback() {
  const el = videoRef.value
  if (!el) {
    return
  }
  if (el.paused) {
    userPaused.value = false
    void el.play()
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

  prefersReducedMotion.value = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion.value) {
    el.pause()
    isPaused.value = true
    return
  }

  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry || !videoRef.value) {
          return
        }
        if (entry.isIntersecting) {
          if (!userPaused.value && videoRef.value.paused) {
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
  else {
    void el.play().catch(() => {})
  }
})

onScopeDispose(() => {
  observer?.disconnect()
  observer = null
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
    <div class="group/media relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-surface-sunken">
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

      <div class="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md border border-line/80 bg-surface/90 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-ink backdrop-blur-xs">
        <AppIcon
          :name="props.media.type === 'video' ? 'film-strip' : 'image'"
          :active="true"
          :size="12"
          class="text-accent"
        />
        <span>{{ badgeLabel }}</span>
      </div>

      <button
        v-if="props.media.type === 'video'"
        type="button"
        :aria-label="isPaused ? 'Putar video preview' : 'Jeda video preview'"
        class="absolute right-2.5 bottom-2.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-line/80 bg-surface/90 text-ink backdrop-blur-xs transition-colors hover:border-accent hover:text-accent"
        @click.stop="toggleVideoPlayback"
      >
        <AppIcon
          :name="isPaused ? 'play' : 'pause'"
          :active="!isPaused"
          :size="15"
        />
      </button>
    </div>

    <figcaption
      v-if="props.media.caption && !props.compact"
      class="font-mono text-xs text-ink-muted"
    >
      {{ props.media.caption }}
    </figcaption>
  </figure>
</template>

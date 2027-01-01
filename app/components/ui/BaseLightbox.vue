<script setup lang="ts">
import type { PersonalPhoto } from '~~/shared/types/portfolio'

const props = withDefaults(
  defineProps<{
    photo?: PersonalPhoto | null
    photos?: readonly PersonalPhoto[]
    startIndex?: number
  }>(),
  {
    photo: null,
    photos: () => [],
    startIndex: 0,
  },
)

const emit = defineEmits<{
  close: []
}>()

const panelRef = ref<HTMLElement | null>(null)
const thumbRefs = ref<Array<HTMLButtonElement | null>>([])
const currentIndex = ref(props.startIndex)

const photoList = computed<readonly PersonalPhoto[]>(() => {
  if (props.photos.length > 0) {
    return props.photos
  }
  return props.photo ? [props.photo] : []
})

const isOpen = computed(() => props.photo !== null)

watch(
  () => [props.photo, props.startIndex],
  () => {
    if (!props.photo) {
      return
    }
    const idx = props.photos.findIndex(item => item.id === props.photo?.id)
    currentIndex.value = idx >= 0 ? idx : Math.min(props.startIndex, Math.max(0, photoList.value.length - 1))
  },
)

watch(currentIndex, async (idx) => {
  await nextTick()
  thumbRefs.value[idx]?.scrollIntoView({
    behavior: 'smooth',
    inline: 'center',
    block: 'nearest',
  })
})

function setThumbRef(el: Element | ComponentPublicInstance | null, idx: number) {
  thumbRefs.value[idx] = el instanceof HTMLButtonElement ? el : null
}

function selectPhoto(idx: number) {
  if (idx < 0 || idx >= photoList.value.length) {
    return
  }
  currentIndex.value = idx
}

const activePhoto = computed<PersonalPhoto | null>(() => {
  if (!isOpen.value) {
    return null
  }
  return photoList.value[currentIndex.value] ?? props.photo
})

const hasMultiple = computed(() => photoList.value.length > 1)

function showPrev() {
  if (!hasMultiple.value) {
    return
  }
  currentIndex.value = (currentIndex.value - 1 + photoList.value.length) % photoList.value.length
}

function showNext() {
  if (!hasMultiple.value) {
    return
  }
  currentIndex.value = (currentIndex.value + 1) % photoList.value.length
}

function onKeydown(event: KeyboardEvent) {
  if (!isOpen.value) {
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    showPrev()
  }
  else if (event.key === 'ArrowRight') {
    event.preventDefault()
    showNext()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onScopeDispose(() => {
  window.removeEventListener('keydown', onKeydown)
})

useFocusTrap(panelRef, isOpen, {
  onEscape: () => emit('close'),
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-all duration-250 ease-expo"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-180 ease-expo"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="activePhoto"
        class="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
        role="dialog"
        aria-modal="true"
        :aria-label="activePhoto.alt"
        @click.self="emit('close')"
      >
        <div
          ref="panelRef"
          class="lightbox-panel relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
        >
          <button
            type="button"
            aria-label="Tutup pratinjau foto"
            class="absolute top-3 right-3 z-20 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-ink"
            @click="emit('close')"
          >
            <AppIcon
              name="x"
              :size="18"
            />
          </button>

          <div class="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-surface-sunken">
            <Transition
              mode="out-in"
              enter-active-class="transition-all duration-250 ease-expo"
              enter-from-class="opacity-0 scale-[0.985]"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition-all duration-150 ease-expo"
              leave-from-class="opacity-100 scale-100"
              leave-to-class="opacity-0 scale-[0.985]"
            >
              <img
                :key="activePhoto.id || activePhoto.src"
                :src="activePhoto.src"
                :alt="activePhoto.alt"
                class="max-h-[62dvh] w-full object-contain sm:max-h-[66dvh]"
              >
            </Transition>

            <button
              v-if="hasMultiple"
              type="button"
              aria-label="Foto sebelumnya"
              class="absolute top-1/2 left-3 z-10 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-ink"
              @click="showPrev"
            >
              <AppIcon
                name="arrow-left"
                :size="18"
              />
            </button>

            <button
              v-if="hasMultiple"
              type="button"
              aria-label="Foto berikutnya"
              class="absolute top-1/2 right-3 z-10 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-ink"
              @click="showNext"
            >
              <AppIcon
                name="arrow-right"
                :size="18"
              />
            </button>
          </div>

          <div class="shrink-0 space-y-3 border-t border-line bg-surface px-5 py-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-sm font-medium text-ink">
                {{ activePhoto.caption || activePhoto.alt }}
              </p>
              <div class="flex items-center gap-2">
                <BaseBadge
                  v-if="activePhoto.tag"
                  tone="accent"
                >
                  {{ activePhoto.tag }}
                </BaseBadge>
                <span
                  v-if="hasMultiple"
                  class="text-xs font-semibold text-ink-muted tabular-nums"
                >
                  {{ currentIndex + 1 }} / {{ photoList.length }}
                </span>
              </div>
            </div>

            <!-- Clickable Thumbnail Strip -->
            <div
              v-if="hasMultiple"
              role="tablist"
              aria-label="Daftar thumbnail foto"
              class="flex gap-2 overflow-x-auto pb-1"
            >
              <button
                v-for="(item, idx) in photoList"
                :key="item.id || `${item.src}-${idx}`"
                :ref="(el) => setThumbRef(el, idx)"
                type="button"
                role="tab"
                :aria-selected="idx === currentIndex"
                :aria-current="idx === currentIndex ? 'true' : undefined"
                :aria-label="`Lihat foto ${idx + 1}: ${item.caption || item.alt}`"
                class="group relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-200 ease-expo sm:h-16 sm:w-24"
                :class="
                  idx === currentIndex
                    ? 'scale-[1.03] border-accent opacity-100 ring-2 ring-accent/25'
                    : 'border-transparent opacity-60 hover:scale-[1.02] hover:border-line-strong hover:opacity-100'
                "
                @click="selectPhoto(idx)"
              >
                <img
                  :src="item.src"
                  :alt="item.alt"
                  loading="lazy"
                  class="size-full object-cover transition-transform duration-300 ease-expo group-hover:scale-105"
                >
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox-panel {
  animation: lightbox-pop 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes lightbox-pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>

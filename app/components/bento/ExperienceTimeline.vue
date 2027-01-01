<script setup lang="ts">
import type { PersonalPhoto } from '~~/shared/types/portfolio'
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'

const { experiences, resolveStackItems } = usePortfolioData()
const { copy, locale } = useLocale()
const {
  selectedExperience,
  selectedExperienceId,
  selectExperience,
  splitAchievementLead,
} = useExperienceSelector()

const activePhoto = ref<PersonalPhoto | null>(null)
const activePhotoIndex = ref(0)
const tabListRef = ref<HTMLElement | null>(null)
const activeTabPillRef = ref<HTMLElement | null>(null)

function positionTabPill(animate: boolean) {
  const pill = activeTabPillRef.value
  const list = tabListRef.value
  if (!pill || !list) {
    return
  }
  const activeBtn = list.querySelector<HTMLButtonElement>('[aria-selected="true"]')
  if (!activeBtn) {
    return
  }

  const apply = () => {
    pill.style.width = `${activeBtn.offsetWidth}px`
    pill.style.height = `${activeBtn.offsetHeight}px`
    pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`
  }

  if (!animate || isReducedMotionPreferred()) {
    apply()
    return
  }

  void loadGsapStudio().then((studio) => {
    if (!studio) {
      apply()
      return
    }
    studio.gsap.to(pill, {
      x: activeBtn.offsetLeft,
      y: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      duration: 0.45,
      ease: 'studioPop',
    })
  })
}

const visiblePhotos = computed(() =>
  (selectedExperience.value?.photos ?? []).slice(0, 3),
)

const overflowPhotoCount = computed(() =>
  Math.max(0, (selectedExperience.value?.photos?.length ?? 0) - 3),
)

function openPhoto(photo: PersonalPhoto, idx: number) {
  activePhotoIndex.value = idx
  activePhoto.value = photo
}

watch(selectedExperienceId, async () => {
  activePhoto.value = null
  activePhotoIndex.value = 0
  await nextTick()
  positionTabPill(true)
})

onMounted(() => {
  nextTick(() => {
    positionTabPill(false)
  })
})
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-heading"
    class="scroll-mt-20 bg-surface-sunken py-16 sm:py-24"
  >
    <div class="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div
          data-gsap-reveal="up"
          class="space-y-2"
        >
          <p class="text-sm font-semibold text-accent">
            {{ locale === 'id' ? 'Perjalanan Karier' : 'Career Journey' }}
          </p>
          <h2
            id="experience-heading"
            class="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl"
          >
            {{ copy.experience.heading }}
          </h2>
        </div>
      </div>

      <!-- Interactive Horizontal Chapter Selector with sliding GSAP pill -->
      <div
        ref="tabListRef"
        role="tablist"
        aria-label="Riwayat pengalaman kerja"
        data-gsap-stagger
        class="relative flex gap-2 overflow-x-auto pb-2"
      >
        <span
          ref="activeTabPillRef"
          aria-hidden="true"
          class="pointer-events-none absolute top-0 left-0 z-0 rounded-2xl bg-accent shadow-[0_10px_24px_rgba(29,78,216,0.22)]"
        />

        <button
          v-for="exp in experiences"
          :key="exp.id"
          type="button"
          role="tab"
          data-gsap-item
          :aria-selected="selectedExperienceId === exp.id"
          class="relative z-10 flex shrink-0 cursor-pointer flex-col rounded-2xl border px-5 py-3.5 text-left transition-colors duration-200"
          :class="
            selectedExperienceId === exp.id
              ? 'border-transparent text-white'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          "
          @click="selectExperience(exp.id)"
        >
          <span
            class="text-[11px] font-semibold"
            :class="selectedExperienceId === exp.id ? 'text-white/80' : 'text-ink-muted'"
          >
            {{ exp.period }}
          </span>
          <span class="mt-0.5 font-heading text-sm font-bold whitespace-nowrap">
            {{ exp.company }}
          </span>
        </button>
      </div>

      <!-- Active Chapter Detail Card -->
      <div
        data-reveal
        class="rounded-3xl border border-line bg-surface p-7 sm:p-10"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-200 ease-expo"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-150 ease-expo"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div
            v-if="selectedExperience"
            :key="selectedExperience.id"
            class="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div class="space-y-4 lg:col-span-5">
              <div class="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink">
                {{ selectedExperience.type }} · {{ selectedExperience.location }}
              </div>
              <h3 class="font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-3xl">
                {{ selectedExperience.role }}
              </h3>
              <p class="text-sm font-semibold text-ink-muted">
                {{ selectedExperience.company }}
              </p>
              <p class="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {{ selectedExperience.summary }}
              </p>
            </div>

            <div class="flex flex-col justify-between space-y-6 lg:col-span-7">
              <ul class="space-y-3">
                <li
                  v-for="point in selectedExperience.achievements"
                  :key="point"
                  class="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base"
                >
                  <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>
                    <template v-if="splitAchievementLead(point).lead">
                      <strong class="font-semibold text-ink">{{ splitAchievementLead(point).lead }}:</strong>
                      {{ splitAchievementLead(point).body }}
                    </template>
                    <template v-else>
                      {{ splitAchievementLead(point).body }}
                    </template>
                  </span>
                </li>
              </ul>

              <!-- Optional Experience Evidence Photos (max 3 visible; +N opens full lightbox carousel) -->
              <div
                v-if="visiblePhotos.length > 0"
                class="border-t border-line pt-5"
              >
                <div class="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
                  <button
                    v-for="(photo, pIdx) in visiblePhotos"
                    :key="photo.id"
                    type="button"
                    class="group relative w-[78%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-xl border border-line bg-surface-sunken text-left transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-line-strong sm:w-auto"
                    @click="openPhoto(photo, pIdx)"
                  >
                    <div class="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        :src="photo.src"
                        :alt="photo.alt"
                        loading="lazy"
                        class="size-full object-cover transition-transform duration-500 ease-expo group-hover:scale-[1.04]"
                      >
                      <div
                        v-if="pIdx === 2 && overflowPhotoCount > 0"
                        class="absolute inset-0 flex flex-col items-center justify-center gap-0.5 bg-ink/65 text-paper backdrop-blur-[2px] transition-colors duration-200 group-hover:bg-ink/75"
                      >
                        <span class="text-lg font-extrabold tabular-nums">+{{ overflowPhotoCount }}</span>
                        <span class="text-[10px] font-medium opacity-90">
                          {{ locale === 'id' ? 'Lihat semua' : 'View all' }}
                        </span>
                      </div>
                    </div>
                    <div
                      v-if="photo.caption || photo.tag"
                      class="flex items-center justify-between gap-2 px-2.5 py-2"
                    >
                      <span class="truncate text-[11px] font-medium text-ink-secondary">
                        {{ photo.caption || photo.alt }}
                      </span>
                      <span
                        v-if="photo.tag"
                        class="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent-ink"
                      >
                        {{ photo.tag }}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 border-t border-line pt-5">
                <span
                  v-for="tech in resolveStackItems(selectedExperience.stackIds)"
                  :key="tech.id"
                  class="rounded-full border border-line bg-surface-sunken px-3 py-1 text-xs font-medium text-ink-secondary"
                >
                  {{ tech.name }}
                </span>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <BaseLightbox
      :photo="activePhoto"
      :photos="selectedExperience?.photos ?? []"
      :start-index="activePhotoIndex"
      @close="activePhoto = null"
    />
  </section>
</template>

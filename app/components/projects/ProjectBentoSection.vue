<script setup lang="ts">
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'

const { resolveStackItems } = usePortfolioData()
const {
  tabs,
  activeCategory,
  filteredProjects,
  setCategory,
} = useProjectFilter()
const { locale, copy } = useLocale()

const gridRef = ref<HTMLElement | null>(null)
const pillGroupRef = ref<HTMLElement | null>(null)
const activePillRef = ref<HTMLElement | null>(null)

function positionActivePill(animate: boolean) {
  const pill = activePillRef.value
  const group = pillGroupRef.value
  if (!pill || !group) {
    return
  }
  const activeBtn = group.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
  if (!activeBtn) {
    return
  }

  const move = () => {
    pill.style.width = `${activeBtn.offsetWidth}px`
    pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`
  }

  if (!animate || isReducedMotionPreferred()) {
    move()
    return
  }

  void loadGsapStudio().then((studio) => {
    if (!studio) {
      move()
      return
    }
    studio.gsap.to(pill, {
      x: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      duration: 0.42,
      ease: 'studioPop',
    })
  })
}

async function handleCategorySelect(category: typeof activeCategory.value) {
  if (category === activeCategory.value) {
    return
  }

  const studio = !isReducedMotionPreferred() ? await loadGsapStudio() : null
  const grid = gridRef.value
  const cards = grid ? Array.from(grid.querySelectorAll<HTMLElement>('article')) : []
  const flipState = studio && cards.length ? studio.Flip.getState(cards) : null

  setCategory(category)
  await nextTick()
  positionActivePill(true)

  if (!studio || !flipState || !grid) {
    return
  }

  const nextCards = Array.from(grid.querySelectorAll<HTMLElement>('article'))
  for (const el of nextCards) {
    el.setAttribute('data-reveal', 'visible')
    el.setAttribute('data-revealed', 'true')
    el.style.transition = 'none'
  }

  studio.Flip.from(flipState, {
    targets: nextCards,
    duration: 0.62,
    ease: 'studioSnap',
    stagger: 0.04,
    absolute: false,
    onEnter: elements =>
      studio.gsap.fromTo(
        elements,
        { opacity: 0, scale: 0.92, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'studioPop', stagger: 0.05, clearProps: 'transform,opacity,transition' },
      ),
    onLeave: elements =>
      studio.gsap.to(elements, {
        opacity: 0,
        scale: 0.94,
        duration: 0.25,
        ease: 'power2.in',
      }),
    onComplete: () => {
      for (const el of nextCards) {
        el.style.transition = ''
      }
      studio.ScrollTrigger.refresh()
    },
  })
}

onMounted(() => {
  nextTick(() => {
    positionActivePill(false)
  })
})
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-heading"
    class="scroll-mt-20 py-16 sm:py-24"
  >
    <div class="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
      <!-- Header + Flip-animated Filter Pills -->
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div
          data-gsap-reveal="up"
          class="space-y-2"
        >
          <p class="text-sm font-semibold text-accent">
            {{ locale === 'id' ? 'Karya Pilihan' : 'Selected Work' }}
          </p>
          <h2
            id="projects-heading"
            class="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl"
          >
            {{ locale === 'id' ? 'Sistem nyata yang sudah dirilis.' : 'Real systems shipped to production.' }}
          </h2>
          <div
            data-gsap-draw
            aria-hidden="true"
            class="h-[3px] w-24 rounded-full bg-accent"
          />
        </div>

        <div
          ref="pillGroupRef"
          role="group"
          aria-label="Filter kategori proyek"
          data-gsap-reveal="right"
          class="relative inline-flex w-fit items-center gap-1 rounded-full border border-line bg-surface p-1"
        >
          <!-- Sliding Flip background pill -->
          <span
            ref="activePillRef"
            aria-hidden="true"
            class="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-accent shadow-[0_6px_16px_rgba(29,78,216,0.25)]"
          />

          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            :aria-pressed="activeCategory === tab.id"
            class="relative z-10 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200"
            :class="
              activeCategory === tab.id
                ? 'text-white'
                : 'text-ink-muted hover:text-ink'
            "
            @click="handleCategorySelect(tab.id)"
          >
            {{ tab.id === 'all' ? copy.projects.allTab : tab.id === 'frontend' ? copy.projects.frontendTab : copy.projects.fullstackTab }}
          </button>
        </div>
      </div>

      <!-- Staggered Creative Showcase Grid -->
      <div
        ref="gridRef"
        class="grid grid-cols-1 gap-6 md:grid-cols-12"
      >
        <article
          v-for="(project, index) in filteredProjects"
          :key="project.slug"
          :data-flip-id="project.slug"
          data-reveal
          :data-gsap-tilt="index === 1 || index === 2 ? '4' : undefined"
          class="group flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 transition-all duration-300 ease-expo hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(29,78,216,0.08)] sm:p-8"
          :class="
            index === 0
              ? 'md:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10'
              : index === 1
                ? 'md:col-span-7 bg-surface-sunken'
                : index === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10'
          "
        >
          <!-- Visual Accent Panel for featured/wide cards -->
          <div
            v-if="index === 0 || index === 3"
            data-gsap-curtain
            data-gsap-parallax="-18"
            class="mb-6 flex flex-col justify-between rounded-2xl p-6 will-change-transform lg:col-span-5 lg:mb-0 lg:min-h-[260px]"
            :class="index === 0 ? 'bg-accent text-white' : 'bg-ink text-paper'"
          >
            <div class="flex items-center justify-between text-xs font-semibold opacity-80">
              <span>{{ project.category }}</span>
              <span>{{ project.year }}</span>
            </div>

            <dl class="my-6 grid grid-cols-3 gap-3">
              <div
                v-for="metric in project.metrics"
                :key="metric.label"
              >
                <dd class="font-display text-xl font-extrabold tabular-nums sm:text-2xl">
                  {{ metric.value }}
                </dd>
                <dt class="mt-0.5 text-[11px] font-medium opacity-75">
                  {{ metric.label }}
                </dt>
              </div>
            </dl>

            <div class="text-xs font-medium opacity-80">
              {{ project.architecture.length }} {{ locale === 'id' ? 'lapisan arsitektur' : 'architecture layers' }}
            </div>
          </div>

          <!-- Content -->
          <div
            class="flex flex-col justify-between space-y-5"
            :class="(index === 0 || index === 3) ? 'lg:col-span-7' : 'h-full'"
          >
            <div class="space-y-3">
              <div
                v-if="index !== 0 && index !== 3"
                class="flex items-center justify-between text-xs font-semibold text-ink-muted"
              >
                <span>{{ project.category }}</span>
                <span>{{ project.year }}</span>
              </div>

              <h3
                class="font-display font-bold leading-[1.08] tracking-[-0.03em] text-ink transition-colors group-hover:text-accent"
                :class="(index === 0 || index === 3) ? 'text-2xl sm:text-4xl' : 'text-2xl sm:text-3xl'"
              >
                <NuxtLink :to="`/projects/${project.slug}`">
                  {{ project.title }}
                </NuxtLink>
              </h3>

              <p class="max-w-[54ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                {{ project.tagline }}
              </p>

              <dl
                v-if="index !== 0 && index !== 3"
                class="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4"
              >
                <div
                  v-for="metric in project.metrics"
                  :key="metric.label"
                >
                  <dd class="font-display text-lg font-bold text-ink tabular-nums">
                    {{ metric.value }}
                  </dd>
                  <dt class="text-[11px] font-medium text-ink-muted">
                    {{ metric.label }}
                  </dt>
                </div>
              </dl>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-4">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in resolveStackItems(project.stackIds).slice(0, 4)"
                  :key="tech.id"
                  class="rounded-full bg-surface-sunken px-3 py-1 text-xs font-medium text-ink-secondary"
                  :class="index === 1 ? 'bg-paper' : ''"
                >
                  {{ tech.name }}
                </span>
              </div>

              <NuxtLink
                :to="`/projects/${project.slug}`"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <span>{{ copy.projects.readCaseStudy }}</span>
                <AppIcon
                  name="arrow-up-right"
                  :size="16"
                />
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

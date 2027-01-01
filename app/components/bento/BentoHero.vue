<script setup lang="ts">
const { profile, projects } = usePortfolioData()
const { navigateToSection } = useActiveSection()
const { locale, copy } = useLocale()

const activeCardIndex = ref(0)

const deckColors = [
  'bg-accent text-white dark:text-[#0b0f19] border-accent',
  'bg-ink text-paper border-ink',
  'bg-surface-sunken text-ink border-line-strong',
  'bg-surface text-ink border-line-strong',
]

function cycleDeck() {
  if (!projects.value.length) {
    return
  }
  activeCardIndex.value = (activeCardIndex.value + 1) % projects.value.length
}

function getCardStyle(idx: number) {
  const total = Math.max(projects.value.length, 1)
  const offset = (idx - activeCardIndex.value + total) % total
  const rotations = [0, 3.5, -2.5, 5]
  const tx = [0, 14, -12, 22]
  const ty = [0, 14, 24, 34]
  const scales = [1, 0.96, 0.92, 0.88]

  return {
    transform: `translate(${tx[offset] ?? 0}px, ${ty[offset] ?? 0}px) rotate(${rotations[offset] ?? 0}deg) scale(${scales[offset] ?? 0.88})`,
    zIndex: total - offset,
    opacity: offset === 3 ? 0.55 : 1,
  }
}
</script>

<template>
  <section
    id="hero"
    aria-label="Personal Introduction"
    class="relative overflow-x-clip scroll-mt-20 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
  >
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
      <!-- Left: Expressive Poster Headline -->
      <div
        data-gsap-hero-scrub
        class="space-y-7 will-change-transform lg:col-span-7"
      >
        <div
          data-gsap-hero
          class="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-[0_2px_8px_rgba(23,23,23,0.03)]"
        >
          <span
            v-if="profile.availableForWork"
            class="inline-block size-2 rounded-full bg-status"
          />
          <span class="font-semibold text-ink">{{ profile.name }}</span>
          <span
            aria-hidden="true"
            class="text-line-strong"
          >•</span>
          <span>{{ profile.location }}</span>
        </div>

        <h1
          data-gsap-hero
          class="font-display text-[clamp(2.85rem,6vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-ink"
        >
          <template v-if="locale === 'id'">
            Membangun produk web yang
            <span class="text-accent">tajam, cepat,</span>
            dan terasa hidup.
          </template>
          <template v-else>
            Crafting web products that feel
            <span class="text-accent">sharp, fast,</span>
            and genuinely alive.
          </template>
        </h1>

        <p
          data-gsap-hero
          class="max-w-[52ch] text-base leading-[1.7] text-ink-secondary sm:text-lg"
        >
          {{ profile.summary }}
        </p>

        <div
          data-gsap-hero
          class="flex flex-wrap items-center gap-3 pt-1"
        >
          <button
            type="button"
            data-gsap-magnetic="0.26"
            class="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:opacity-95 dark:text-[#0b0f19]"
            @click="navigateToSection('projects')"
          >
            <span>{{ copy.hero.exploreCaseStudies }}</span>
            <AppIcon
              name="arrow-right"
              :size="16"
            />
          </button>

          <button
            type="button"
            data-gsap-magnetic="0.2"
            class="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
            @click="navigateToSection('contact')"
          >
            <span>{{ copy.hero.openContact }}</span>
          </button>

          <a
            v-if="profile.cvUrl"
            :href="profile.cvUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[48px] items-center gap-1.5 px-3 text-sm font-semibold text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            {{ copy.hero.downloadCv }}
          </a>
        </div>
      </div>

      <!-- Right: Interactive Stacked Project Deck -->
      <div
        data-gsap-hero-visual
        data-gsap-parallax="-32"
        class="flex flex-col items-center lg:col-span-5"
      >
        <div class="relative w-full max-w-[360px]">
          <!-- Restrained editorial halo anchored behind the deck column -->
          <div
            data-hero-frame
            aria-hidden="true"
            class="pointer-events-none absolute top-[47%] left-1/2 -z-10 size-[328px] -translate-x-1/2 -translate-y-1/2 sm:size-[368px]"
          >
            <div class="size-full rounded-full border border-line-strong/70 bg-accent/[0.04] dark:border-line-strong/80 dark:bg-accent/[0.07]" />
            <svg
              viewBox="0 0 368 368"
              class="absolute inset-0 size-full text-accent/35 dark:text-accent/40"
              fill="none"
            >
              <circle
                cx="184"
                cy="184"
                r="164"
                stroke="currentColor"
                stroke-width="1"
                stroke-dasharray="4 8"
              />
              <line
                x1="184"
                y1="6"
                x2="184"
                y2="16"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-linecap="round"
              />
              <line
                x1="184"
                y1="352"
                x2="184"
                y2="362"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-linecap="round"
              />
              <line
                x1="6"
                y1="184"
                x2="16"
                y2="184"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-linecap="round"
              />
              <line
                x1="352"
                y1="184"
                x2="362"
                y2="184"
                stroke="currentColor"
                stroke-width="1.25"
                stroke-linecap="round"
              />
            </svg>
          </div>

          <div
            data-gsap-tilt="7"
            class="relative h-[320px] w-full cursor-pointer select-none will-change-transform sm:h-[340px]"
            role="region"
            :aria-label="locale === 'id' ? 'Dek proyek interaktif' : 'Interactive project deck'"
            @click="cycleDeck"
          >
            <article
              v-for="(proj, idx) in projects"
              :key="proj.slug"
              data-gsap-deck-card
              class="absolute inset-x-0 top-0 flex h-[285px] flex-col justify-between rounded-3xl border p-6 shadow-[0_18px_40px_rgba(23,23,23,0.08)] transition-all duration-500 ease-expo sm:p-7"
              :class="deckColors[idx % deckColors.length]"
              :style="getCardStyle(idx)"
            >
              <div class="flex items-center justify-between text-xs font-semibold opacity-80">
                <span>{{ proj.category }}</span>
                <span>{{ proj.year }}</span>
              </div>

              <div class="space-y-2.5">
                <h2 class="font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em]">
                  {{ proj.title }}
                </h2>
                <p class="line-clamp-2 text-xs leading-relaxed opacity-85 sm:text-sm">
                  {{ proj.tagline }}
                </p>
              </div>

              <div class="flex items-center justify-between border-t border-current/20 pt-4 text-xs font-semibold">
                <span>{{ proj.metrics[0]?.value }} · {{ proj.metrics[0]?.label }}</span>
                <NuxtLink
                  :to="`/projects/${proj.slug}`"
                  class="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80"
                  @click.stop
                >
                  <span>{{ locale === 'id' ? 'Buka' : 'Open' }}</span>
                  <AppIcon
                    name="arrow-up-right"
                    :size="13"
                  />
                </NuxtLink>
              </div>
            </article>
          </div>
        </div>

        <div class="relative z-10 mt-5 flex items-center gap-2 sm:mt-6">
          <button
            v-for="(proj, idx) in projects"
            :key="proj.slug"
            type="button"
            :aria-label="locale === 'id' ? `Tampilkan ${proj.title}` : `Show ${proj.title}`"
            class="h-2 cursor-pointer rounded-full transition-all duration-300"
            :class="activeCardIndex === idx ? 'w-7 bg-accent' : 'w-2 bg-line-strong hover:bg-ink-muted'"
            @click="activeCardIndex = idx"
          />
          <span class="ml-2 text-xs font-medium text-ink-muted">
            {{ locale === 'id' ? 'Klik dek untuk ganti' : 'Click deck to shuffle' }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

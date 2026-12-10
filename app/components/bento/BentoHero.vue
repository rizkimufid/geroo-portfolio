<script setup lang="ts">
const { profile } = usePortfolioData()
const { formattedTime, isHydrated } = useLiveClock()
const { navigateToSection, activeSectionId } = useActiveSection()
const { openPalette, isOpen } = useCommandPalette()
const { shortcutLabel } = usePlatformShortcut()
const { copy } = useLocale()
</script>

<template>
  <article
    class="relative flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10"
  >
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 pb-4">
        <div class="inline-flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.06em] text-ink-secondary">
          <span class="inline-block size-2 rounded-full bg-accent" />
          <span class="font-semibold text-ink">{{ profile.name }}</span>
          <span class="text-ink-faint">(@{{ profile.handle }})</span>
          <span
            aria-hidden="true"
            class="text-line-strong"
          >·</span>
          <span class="uppercase tracking-[0.12em]">{{ profile.role }}</span>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 font-mono text-xs text-ink-muted">
          <span
            v-if="profile.availableForWork"
            class="inline-flex items-center gap-1.5 rounded-full border border-status/30 bg-status-soft px-2.5 py-0.5 font-sans text-[11px] font-semibold text-status"
          >
            <span class="size-1.5 rounded-full bg-status" />
            {{ copy.hero.available }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <AppIcon
              name="map-pin"
              :active="activeSectionId === 'hero'"
              :size="14"
              class="text-accent"
            />
            {{ profile.location }}
          </span>
          <span
            aria-hidden="true"
            class="text-line-strong"
          >|</span>
          <span class="inline-flex items-center gap-1.5 tabular-nums">
            <AppIcon
              name="clock"
              :active="isHydrated"
              :size="14"
              class="text-ink-faint"
            />
            {{ formattedTime }}
          </span>
        </div>
      </div>

      <div class="space-y-4">
        <h1 class="font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
          {{ profile.headlineLead }}
          <em class="font-serif italic text-accent">{{ profile.headlineItalic }}</em>
          {{ profile.headlineTail }}
        </h1>

        <p class="max-w-[54ch] text-base leading-[1.65] text-ink-secondary sm:text-[1.05rem]">
          {{ profile.summary }}
        </p>
      </div>
    </div>

    <div class="mt-8 flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-surface transition-colors duration-200 hover:bg-accent"
        @click="navigateToSection('projects')"
      >
        <AppIcon
          name="folder-notch"
          :active="activeSectionId === 'projects'"
          :size="17"
        />
        <span>{{ copy.hero.exploreCaseStudies }}</span>
        <AppIcon
          name="arrow-right"
          :size="15"
        />
      </button>

      <button
        type="button"
        class="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface-hover"
        @click="openPalette"
      >
        <AppIcon
          name="magnifying-glass"
          :active="isOpen"
          :size="16"
          class="text-accent"
        />
        <span>{{ copy.hero.openWorkbench }}</span>
        <kbd class="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
          {{ shortcutLabel }}
        </kbd>
      </button>

      <a
        v-if="profile.cvUrl"
        :href="profile.cvUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
      >
        <AppIcon
          name="download-simple"
          :size="16"
          class="text-accent"
        />
        <span>{{ copy.hero.downloadCv }}</span>
      </a>
    </div>
  </article>
</template>

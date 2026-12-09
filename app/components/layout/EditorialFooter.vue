<script setup lang="ts">
const { profile } = usePortfolioData()
const { formattedTime } = useLiveClock()
const { navigateToSection } = useActiveSection()
const { copy } = useLocale()
const currentYear = new Date().getFullYear()
const isDev = import.meta.dev
</script>

<template>
  <footer class="mt-20 border-t border-line bg-surface/60">
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div class="space-y-2">
          <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            <span>{{ copy.footer.editionLabel }} {{ currentYear }}</span>
            <span>·</span>
            <span class="tabular-nums">{{ formattedTime }}</span>
          </div>
          <p class="max-w-md text-sm leading-relaxed text-ink-muted">
            {{ copy.footer.description }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4">
          <a
            v-for="social in profile.socials"
            :key="social.id"
            :href="social.href"
            :target="social.href.startsWith('http') ? '_blank' : undefined"
            :rel="social.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            class="group inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-surface-sunken hover:text-ink"
          >
            <AppIcon
              :name="social.icon"
              :size="16"
              class="text-ink-muted transition-colors group-hover:text-accent"
            />
            <span>{{ social.label }}</span>
          </a>

          <NuxtLink
            v-if="isDev"
            to="/admin"
            class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-sunken px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <AppIcon
              name="pencil-simple"
              :size="14"
            />
            <span>{{ copy.footer.cmsAdmin }}</span>
          </NuxtLink>

          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            @click="navigateToSection('hero')"
          >
            <AppIcon
              name="arrow-up"
              :size="14"
            />
            <span>{{ copy.footer.backToTop }}</span>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

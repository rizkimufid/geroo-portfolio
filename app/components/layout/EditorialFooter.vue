<script setup lang="ts">
const { profile } = usePortfolioData()
const { navigateToSection } = useActiveSection()
const { openPalette } = useCommandPalette()
const { openDrawer } = useTerminalDrawer()
const { copy } = useLocale()
const currentYear = new Date().getFullYear()
const isDev = import.meta.dev
</script>

<template>
  <footer class="border-t border-line bg-paper">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-8">
      <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span class="font-display font-bold text-ink">
          {{ profile.handle }}<span class="text-accent">.</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>© {{ currentYear }} {{ profile.name }}</span>
      </div>

      <div class="flex flex-wrap items-center gap-5 text-xs font-semibold">
        <button
          type="button"
          class="cursor-pointer transition-colors hover:text-ink"
          @click="openDrawer"
        >
          workbench.cli
        </button>

        <button
          type="button"
          class="cursor-pointer transition-colors hover:text-ink"
          @click="openPalette"
        >
          Command
        </button>

        <NuxtLink
          v-if="isDev"
          to="/admin"
          class="transition-colors hover:text-ink"
        >
          CMS
        </NuxtLink>

        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1 text-ink transition-colors hover:text-accent"
          @click="navigateToSection('hero')"
        >
          <span>{{ copy.footer.backToTop }}</span>
          <AppIcon
            name="arrow-up"
            :size="13"
          />
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { hydratePortfolioOnInit } = usePortfolioData()
const { registerGlobalPaletteShortcuts } = useCommandPalette()
const { registerThemeSync } = useTheme()
const { registerLocaleSync } = useLocale()

await hydratePortfolioOnInit()
registerGlobalPaletteShortcuts()
registerThemeSync()
registerLocaleSync()
</script>

<template>
  <div class="paper-drafting-grid flex min-h-dvh flex-col bg-paper text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-surface"
    >
      Lewati ke konten utama
    </a>

    <NuxtRouteAnnouncer />
    <TopNavBar />

    <main
      id="main-content"
      class="flex-1"
    >
      <NuxtPage />
    </main>

    <EditorialFooter />
    <CommandPalette />
    <ConfirmDialog />
  </div>
</template>

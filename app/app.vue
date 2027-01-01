<script setup lang="ts">
const { hydratePortfolioOnInit } = usePortfolioData()
const { registerGlobalPaletteShortcuts } = useCommandPalette()
const { registerThemeSync } = useTheme()
const { registerLocaleSync } = useLocale()
const route = useRoute()

const isAdminRoute = computed(() => route.path.startsWith('/admin'))

await hydratePortfolioOnInit()
registerGlobalPaletteShortcuts()
registerThemeSync()
registerLocaleSync()
</script>

<template>
  <div class="relative flex min-h-dvh flex-col bg-paper text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-paper"
    >
      Lewati ke konten utama
    </a>

    <NuxtRouteAnnouncer />
    <TopNavBar v-if="!isAdminRoute" />

    <main
      id="main-content"
      class="relative z-10 flex-1"
    >
      <NuxtPage />
    </main>

    <EditorialFooter v-if="!isAdminRoute" />
    <CommandPalette v-if="!isAdminRoute" />
    <TerminalDrawer v-if="!isAdminRoute" />
    <ConfirmDialog />
  </div>
</template>

<script setup lang="ts">
import type { SectionId } from '~~/shared/types/portfolio'

const { profile, navSections } = usePortfolioData()
const { activeSectionId, navigateToSection } = useActiveSection()
const { isOpen, togglePalette } = useCommandPalette()
const { shortcutLabel } = usePlatformShortcut()
const { isMobileMenuOpen, closeMobileMenu, toggleMobileMenu } = useMobileNav()
const route = useRoute()
const isDev = import.meta.dev

const isHomeRoute = computed(() => route.path === '/')

async function handleMobileSectionClick(id: SectionId) {
  closeMobileMenu()
  await navigateToSection(id)
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <div class="flex shrink-0 items-center gap-3">
        <NuxtLink
          to="/"
          class="group inline-flex shrink-0 items-baseline whitespace-nowrap focus-visible:rounded-md"
        >
          <span class="font-serif text-2xl leading-none tracking-tight text-ink transition-colors group-hover:text-accent">
            {{ profile.handle }}<span class="text-accent">.</span>
          </span>
        </NuxtLink>

        <span
          v-if="profile.availableForWork"
          class="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-status-soft px-2.5 py-0.5 text-xs font-medium text-status 2xl:inline-flex"
        >
          <span class="size-1.5 rounded-full bg-status" />
          Available
        </span>
      </div>

      <nav
        aria-label="Navigasi Utama"
        class="hidden min-w-0 items-center gap-0.5 md:flex lg:gap-1"
      >
        <button
          v-for="item in navSections"
          :key="item.id"
          type="button"
          class="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm transition-colors duration-200 lg:px-3"
          :class="
            isHomeRoute && activeSectionId === item.id
              ? 'bg-surface font-semibold text-ink shadow-2xs ring-1 ring-line'
              : 'text-ink-muted hover:bg-surface-hover hover:text-ink'
          "
          :aria-current="isHomeRoute && activeSectionId === item.id ? 'location' : undefined"
          @click="navigateToSection(item.id)"
        >
          <AppIcon
            :name="item.icon"
            :active="isHomeRoute && activeSectionId === item.id"
            :size="16"
            :class="isHomeRoute && activeSectionId === item.id ? 'text-accent' : 'text-ink-faint'"
          />
          <span class="whitespace-nowrap">{{ item.label }}</span>
        </button>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <button
          type="button"
          class="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-3"
          :class="
            isOpen
              ? 'border-accent bg-accent-soft text-accent-ink'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          "
          aria-haspopup="dialog"
          :aria-expanded="isOpen"
          @click="togglePalette"
        >
          <AppIcon
            name="command"
            :active="isOpen"
            :size="15"
            :class="isOpen ? 'text-accent' : 'text-ink-muted'"
          />
          <span class="hidden whitespace-nowrap sm:inline">Command</span>
          <kbd class="whitespace-nowrap rounded border border-line bg-surface-sunken px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-muted">
            {{ shortcutLabel }}
          </kbd>
        </button>

        <button
          type="button"
          aria-label="Buka menu navigasi"
          :aria-expanded="isMobileMenuOpen"
          class="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink md:hidden"
          @click="toggleMobileMenu"
        >
          <AppIcon
            :name="isMobileMenuOpen ? 'x' : 'list'"
            :active="isMobileMenuOpen"
            :size="18"
          />
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-150 ease-expo"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-100 ease-expo"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isMobileMenuOpen"
          class="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Mobile"
          @click.self="closeMobileMenu"
        >
          <div class="w-full rounded-t-2xl border-t border-line-strong bg-surface px-5 pt-3 pb-7 shadow-2xl">
            <div
              aria-hidden="true"
              class="mx-auto mb-4 h-1.5 w-11 rounded-full bg-line-strong"
            />
            <div class="mb-3 flex items-center justify-between border-b border-line pb-3">
              <div>
                <div class="font-serif text-xl text-ink">
                  {{ profile.name }}
                </div>
                <div class="font-mono text-[11px] text-ink-muted">
                  @{{ profile.handle }} · {{ profile.role }}
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup menu"
                class="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-muted"
                @click="closeMobileMenu"
              >
                <AppIcon
                  name="x"
                  :size="16"
                />
              </button>
            </div>

            <nav
              aria-label="Navigasi Mobile"
              class="space-y-1.5"
            >
              <button
                v-for="item in navSections"
                :key="item.id"
                type="button"
                class="flex min-h-[46px] w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors"
                :class="
                  isHomeRoute && activeSectionId === item.id
                    ? 'border-accent bg-accent-soft text-ink'
                    : 'border-transparent bg-paper text-ink-secondary hover:border-line'
                "
                @click="handleMobileSectionClick(item.id)"
              >
                <span class="inline-flex items-center gap-3">
                  <AppIcon
                    :name="item.icon"
                    :active="isHomeRoute && activeSectionId === item.id"
                    :size="18"
                    :class="isHomeRoute && activeSectionId === item.id ? 'text-accent' : 'text-ink-muted'"
                  />
                  <span>{{ item.label }}</span>
                </span>
                <AppIcon
                  name="arrow-right"
                  :size="14"
                  class="text-ink-faint"
                />
              </button>

              <NuxtLink
                v-if="isDev"
                to="/admin"
                class="mt-2 flex min-h-[46px] w-full items-center justify-between rounded-xl border border-line bg-surface-sunken px-4 py-2.5 text-sm font-semibold text-ink"
                @click="closeMobileMenu"
              >
                <span class="inline-flex items-center gap-3">
                  <AppIcon
                    name="pencil-simple"
                    :size="18"
                    class="text-accent"
                  />
                  <span>CMS Admin Workbench</span>
                </span>
                <AppIcon
                  name="arrow-up-right"
                  :size="14"
                  class="text-ink-muted"
                />
              </NuxtLink>
            </nav>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

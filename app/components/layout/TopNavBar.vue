<script setup lang="ts">
import type { SectionId } from '~~/shared/types/portfolio'
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'

const { profile, navSections } = usePortfolioData()
const { activeSectionId, navigateToSection } = useActiveSection()
const { isMobileMenuOpen, closeMobileMenu, toggleMobileMenu } = useMobileNav()
const { isDark, toggleTheme } = useTheme()
const { locale, copy, toggleLocale } = useLocale()
const route = useRoute()

const isHomeRoute = computed(() => route.path === '/')
const isAboutRoute = computed(() => route.path === '/about')
const isArticlesRoute = computed(() => route.path.startsWith('/articles'))
const mobileDrawerRef = ref<HTMLElement | null>(null)
const navRef = ref<HTMLElement | null>(null)
const activePillRef = ref<HTMLElement | null>(null)
const isPillVisible = ref(false)
const isPillOnPageRoute = ref(false)

let gsapInstance: typeof import('gsap').gsap | null = null
let resizeObserver: ResizeObserver | null = null

function isRouteItem(id: SectionId) {
  return id === 'about' || id === 'articles'
}

const sectionLinks = computed(() =>
  navSections.filter(item => item.id !== 'hero' && item.id !== 'playground' && !isRouteItem(item.id)),
)

const pageLinks = computed(() =>
  navSections.filter(item => isRouteItem(item.id)),
)

const activeNavId = computed<SectionId | null>(() => {
  if (isAboutRoute.value) {
    return 'about'
  }
  if (isArticlesRoute.value) {
    return 'articles'
  }
  if (isHomeRoute.value) {
    const existsInNav = sectionLinks.value.some(item => item.id === activeSectionId.value)
    return existsInNav ? activeSectionId.value : null
  }
  return null
})

function isNavItemActive(id: SectionId) {
  return activeNavId.value === id
}

function updateActivePill(animate: boolean) {
  const nav = navRef.value
  const pill = activePillRef.value
  const id = activeNavId.value
  if (!nav || !pill) {
    return
  }

  if (!id) {
    isPillVisible.value = false
    if (!animate || !gsapInstance || isReducedMotionPreferred()) {
      gsapInstance?.killTweensOf(pill)
      pill.style.opacity = '0'
      pill.style.transform = 'scale(0.92)'
      return
    }
    gsapInstance.killTweensOf(pill)
    gsapInstance.to(pill, {
      opacity: 0,
      scale: 0.92,
      duration: 0.2,
      ease: 'power2.out',
    })
    return
  }

  const target = nav.querySelector<HTMLElement>(`[data-nav-id="${id}"]`)
  if (!target) {
    return
  }

  const targetX = target.offsetLeft
  const targetWidth = target.offsetWidth
  const targetHeight = target.offsetHeight
  const targetTop = target.offsetTop
  const wasHidden = !isPillVisible.value

  isPillOnPageRoute.value = isRouteItem(id)
  isPillVisible.value = true

  pill.style.top = `${targetTop}px`
  pill.style.height = `${targetHeight}px`

  if (!animate || !gsapInstance || isReducedMotionPreferred()) {
    gsapInstance?.killTweensOf(pill)
    pill.style.width = `${targetWidth}px`
    pill.style.opacity = '1'
    pill.style.transform = `translate3d(${targetX}px, 0, 0) scale(1)`
    return
  }

  gsapInstance.killTweensOf(pill)

  if (wasHidden) {
    gsapInstance.set(pill, { x: targetX, width: targetWidth, scale: 0.94, opacity: 0 })
    gsapInstance.to(pill, {
      opacity: 1,
      scale: 1,
      duration: 0.24,
      ease: 'power3.out',
    })
    return
  }

  // Use studioSnap (no overshoot) so long jumps like Proses -> Kontak never slam past the divider/edge
  gsapInstance.to(pill, {
    x: targetX,
    width: targetWidth,
    opacity: 1,
    scale: 1,
    duration: 0.38,
    ease: 'studioSnap',
  })
}

watch([activeNavId, locale], async () => {
  await nextTick()
  updateActivePill(true)
})

onMounted(async () => {
  await nextTick()
  updateActivePill(false)

  const studio = await loadGsapStudio()
  gsapInstance = studio?.gsap ?? null
  await nextTick()
  updateActivePill(false)

  if (typeof ResizeObserver !== 'undefined' && navRef.value) {
    resizeObserver = new ResizeObserver(() => {
      if (activePillRef.value && gsapInstance?.isTweening(activePillRef.value)) {
        return
      }
      updateActivePill(false)
    })
    resizeObserver.observe(navRef.value)
  }
})

onScopeDispose(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
  gsapInstance = null
})

useFocusTrap(mobileDrawerRef, isMobileMenuOpen, {
  onEscape: closeMobileMenu,
})

async function handleMobileSectionClick(id: SectionId) {
  closeMobileMenu()
  await navigateToSection(id)
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-paper/85 backdrop-blur-md">
    <div
      data-gsap-progress
      aria-hidden="true"
      class="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-accent"
    />

    <div class="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
      <NuxtLink
        to="/"
        class="inline-flex shrink-0 items-center font-display text-xl font-extrabold tracking-[-0.04em] text-ink transition-opacity hover:opacity-75"
      >
        <span>{{ profile.handle }}</span>
        <span class="text-accent">.</span>
      </NuxtLink>

      <!-- Floating pill nav with sliding GSAP active indicator -->
      <nav
        ref="navRef"
        aria-label="Navigasi Utama"
        class="relative hidden items-center gap-0.5 rounded-full border border-line bg-surface p-1 shadow-[0_2px_12px_rgba(23,23,23,0.04)] md:flex lg:gap-1"
      >
        <!-- Single shared sliding indicator pill -->
        <span
          ref="activePillRef"
          aria-hidden="true"
          class="pointer-events-none absolute left-0 z-0 rounded-full transition-colors duration-250 ease-expo will-change-transform"
          :class="isPillOnPageRoute ? 'bg-accent shadow-[0_4px_14px_rgba(29,78,216,0.28)]' : 'bg-ink'"
          style="opacity: 0;"
        />

        <a
          v-for="item in sectionLinks"
          :key="item.id"
          :data-nav-id="item.id"
          :href="isHomeRoute ? item.href : `/${item.href}`"
          class="relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-250 ease-expo lg:px-4 lg:text-sm"
          :class="
            isNavItemActive(item.id)
              ? 'text-paper'
              : 'text-ink-muted hover:text-ink'
          "
          :aria-current="isNavItemActive(item.id) ? 'location' : undefined"
          @click.prevent="navigateToSection(item.id)"
        >
          {{ copy.nav[item.id] }}
        </a>

        <span
          aria-hidden="true"
          class="relative z-10 mx-1 h-4 w-px shrink-0 bg-line-strong/80"
        />

        <NuxtLink
          v-for="item in pageLinks"
          :key="item.id"
          :data-nav-id="item.id"
          :to="item.href"
          class="relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-250 ease-expo lg:px-4 lg:text-sm"
          :class="
            isNavItemActive(item.id)
              ? 'text-white dark:text-[#0b0f19]'
              : 'text-ink-muted hover:text-ink'
          "
          :aria-current="isNavItemActive(item.id) ? 'page' : undefined"
        >
          {{ copy.nav[item.id] }}
        </NuxtLink>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <button
          type="button"
          :aria-label="locale === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'"
          class="inline-flex h-9 min-w-[42px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface px-3 text-xs font-semibold uppercase text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          @click="toggleLocale"
        >
          {{ locale.toUpperCase() }}
        </button>

        <button
          type="button"
          :aria-label="isDark ? copy.theme.activateLight : copy.theme.activateDark"
          :aria-pressed="isDark"
          class="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          @click="toggleTheme"
        >
          <span class="inline-flex dark:hidden">
            <AppIcon
              name="moon"
              :size="15"
            />
          </span>
          <span class="hidden dark:inline-flex">
            <AppIcon
              name="sun"
              :size="15"
            />
          </span>
        </button>

        <button
          type="button"
          aria-label="Buka menu navigasi"
          :aria-expanded="isMobileMenuOpen"
          class="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
          @click="toggleMobileMenu"
        >
          <AppIcon
            :name="isMobileMenuOpen ? 'x' : 'list'"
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
        leave-active-class="transition-opacity duration-120 ease-expo"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isMobileMenuOpen"
          class="fixed inset-0 z-50 flex flex-col bg-paper px-6 py-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Mobile"
        >
          <div
            ref="mobileDrawerRef"
            class="flex h-full flex-col justify-between"
          >
            <div class="flex items-center justify-between border-b border-line pb-4">
              <span class="font-display text-xl font-extrabold tracking-[-0.04em] text-ink">
                {{ profile.handle }}<span class="text-accent">.</span>
              </span>
              <button
                type="button"
                aria-label="Tutup menu"
                class="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line text-ink"
                @click="closeMobileMenu"
              >
                <AppIcon
                  name="x"
                  :size="18"
                />
              </button>
            </div>

            <nav
              aria-label="Navigasi Mobile"
              class="my-6 flex flex-col gap-2 overflow-y-auto"
            >
              <a
                v-for="item in sectionLinks"
                :key="item.id"
                :href="isHomeRoute ? item.href : `/${item.href}`"
                class="flex min-h-[54px] items-center justify-between rounded-2xl border border-line bg-surface px-5 font-heading text-xl font-semibold text-ink"
                @click.prevent="handleMobileSectionClick(item.id)"
              >
                <span>{{ copy.nav[item.id] }}</span>
                <AppIcon
                  name="arrow-right"
                  :size="18"
                  class="text-accent"
                />
              </a>

              <div class="my-2 flex items-center gap-3 px-1">
                <span class="h-px flex-1 bg-line" />
                <span class="text-[11px] font-bold tracking-[0.1em] uppercase text-ink-muted">
                  {{ locale === 'id' ? 'Halaman' : 'Pages' }}
                </span>
                <span class="h-px flex-1 bg-line" />
              </div>

              <NuxtLink
                v-for="item in pageLinks"
                :key="item.id"
                :to="item.href"
                class="flex min-h-[54px] items-center justify-between rounded-2xl border px-5 font-heading text-xl font-semibold transition-colors"
                :class="
                  isNavItemActive(item.id)
                    ? 'border-accent bg-accent-soft text-accent-ink'
                    : 'border-line bg-surface text-ink'
                "
                @click="closeMobileMenu"
              >
                <span>{{ copy.nav[item.id] }}</span>
                <AppIcon
                  name="arrow-right"
                  :size="18"
                  class="text-accent"
                />
              </NuxtLink>
            </nav>

            <div class="flex items-center justify-between border-t border-line pt-4 text-sm text-ink-muted">
              <button
                type="button"
                class="cursor-pointer font-semibold text-ink"
                @click="toggleTheme"
              >
                {{ isDark ? 'Light Mode' : 'Dark Mode' }}
              </button>
              <button
                type="button"
                class="cursor-pointer font-semibold uppercase text-ink"
                @click="toggleLocale"
              >
                {{ locale === 'id' ? 'English (EN)' : 'Indonesia (ID)' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import type { AppIconName } from '~~/shared/types/icons'
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'

interface BuildChapter {
  index: string
  title: string
  desc: string
  tag: string
  icon: AppIconName
  artifactLabel: string
  artifactMeta: string
  statusText: string
  deliverable: string
}

const { locale } = useLocale()

const activeStep = ref(0)
const isPinnedMode = ref(false)
const scrollSectionRef = ref<HTMLElement | null>(null)
const progressFillRef = ref<HTMLElement | null>(null)
const cardStackRef = ref<HTMLElement | null>(null)
const cardEls = ref<Array<HTMLElement | null>>([])
const treeConnectorRef = ref<SVGPathElement | null>(null)
const easingGuideRef = ref<SVGPathElement | null>(null)
const easingCurveRef = ref<SVGPathElement | null>(null)
const easingBeadRef = ref<SVGCircleElement | null>(null)

const chapters = computed<BuildChapter[]>(() =>
  locale.value === 'id'
    ? [
        {
          index: '01',
          title: 'Ide & Desain Sistem',
          desc: 'Menyusun fondasi visual, struktur informasi, dan pola interaksi yang jelas sebelum menulis satu baris kode pun.',
          tag: 'Fondasi',
          icon: 'layout',
          artifactLabel: 'Sistem Token & Grid',
          artifactMeta: 'Warna · Tipografi · Ritme 4px',
          statusText: 'WCAG AA',
          deliverable: 'Token warna light/dark & hierarki tipografi terkunci',
        },
        {
          index: '02',
          title: 'Arsitektur Modular',
          desc: 'Memecah antarmuka kompleks menjadi komponen terisolasi yang mudah diuji, dirawat, dan dipakai ulang lintas tim.',
          tag: 'Struktur',
          icon: 'stack',
          artifactLabel: 'Pohon Modul & Composable',
          artifactMeta: 'Batas Komponen · State Terbagi',
          statusText: 'Terisolasi',
          deliverable: 'Kontrak tipe ketat antara UI primitif & logika domain',
        },
        {
          index: '03',
          title: 'Motion & Kecepatan',
          desc: 'Menambahkan koreografi gerak yang responsif dan bermakna tanpa mengorbankan frame rate maupun aksesibilitas.',
          tag: 'Interaksi',
          icon: 'lightning',
          artifactLabel: 'Kurva Easing & Anggaran Frame',
          artifactMeta: 'Expo Out · GPU Composited',
          statusText: '60 FPS',
          deliverable: 'Transisi ringan dengan dukungan penuh reduced-motion',
        },
        {
          index: '04',
          title: 'Skala Produksi',
          desc: 'Merilis sistem yang stabil, terukur, dan cepat diakses pengguna nyata dengan arsitektur siap berkembang.',
          tag: 'Rilis',
          icon: 'shield-check',
          artifactLabel: 'Gerbang Kualitas Produksi',
          artifactMeta: 'Lint · Typecheck · Build · Test',
          statusText: 'Siap Rilis',
          deliverable: 'Verifikasi otomatis penuh sebelum deploy ke edge',
        },
      ]
    : [
        {
          index: '01',
          title: 'Concept & System Design',
          desc: 'Shaping clear visual hierarchy, information structure, and interaction patterns before writing production code.',
          tag: 'Foundation',
          icon: 'layout',
          artifactLabel: 'Token & Grid Blueprint',
          artifactMeta: 'Palette · Type Scale · 4px Rhythm',
          statusText: 'WCAG AA',
          deliverable: 'Locked light/dark CSS tokens & editorial type hierarchy',
        },
        {
          index: '02',
          title: 'Modular Architecture',
          desc: 'Breaking complex interfaces into isolated, testable modules that teams can reuse and evolve safely.',
          tag: 'Structure',
          icon: 'stack',
          artifactLabel: 'Module & Composable Tree',
          artifactMeta: 'Clean Boundaries · Shared State',
          statusText: 'Isolated',
          deliverable: 'Typed contracts between UI primitives & domain composables',
        },
        {
          index: '03',
          title: 'Motion & Speed',
          desc: 'Adding responsive, purposeful choreography that feels tactile while keeping frame rates sharp and accessible.',
          tag: 'Craft',
          icon: 'lightning',
          artifactLabel: 'Easing Curve & Frame Budget',
          artifactMeta: 'Expo Out · GPU Composited',
          statusText: '60 FPS',
          deliverable: 'Lightweight transitions with full reduced-motion safety',
        },
        {
          index: '04',
          title: 'Production Scale',
          desc: 'Shipping resilient, measurable web systems ready for real users and continuous product growth.',
          tag: 'Scale',
          icon: 'shield-check',
          artifactLabel: 'Production Quality Gate',
          artifactMeta: 'Lint · Typecheck · Build · Test',
          statusText: 'Verified',
          deliverable: 'Automated verification pipeline prior to edge deployment',
        },
      ],
)

const activeChapter = computed(() => chapters.value[activeStep.value] ?? chapters.value[0]!)

function setCardEl(el: Element | ComponentPublicInstance | null, idx: number) {
  cardEls.value[idx] = el instanceof HTMLElement ? el : null
}

function setTreeConnectorRef(el: Element | ComponentPublicInstance | null) {
  treeConnectorRef.value = el instanceof SVGPathElement ? el : null
}

function setEasingGuideRef(el: Element | ComponentPublicInstance | null) {
  easingGuideRef.value = el instanceof SVGPathElement ? el : null
}

function setEasingCurveRef(el: Element | ComponentPublicInstance | null) {
  easingCurveRef.value = el instanceof SVGPathElement ? el : null
}

function setEasingBeadRef(el: Element | ComponentPublicInstance | null) {
  easingBeadRef.value = el instanceof SVGCircleElement ? el : null
}

let mm: gsap.MatchMedia | null = null
let masterTl: { scrollTrigger?: { start: number, end: number } } | null = null
let gsapInstance: typeof import('gsap').gsap | null = null

const { tablistRef, handleTabKeydown } = useTablistNavigation(
  chapters,
  chapter => chapter.index,
  () => activeChapter.value.index,
  (key) => {
    const idx = chapters.value.findIndex(item => item.index === key)
    if (idx !== -1) {
      selectChapter(idx)
    }
  },
  'both',
)

function selectChapter(index: number) {
  activeStep.value = index

  const st = masterTl?.scrollTrigger
  if (isPinnedMode.value && st && typeof window !== 'undefined') {
    const ratio = index / Math.max(chapters.value.length - 1, 1)
    const targetY = st.start + (st.end - st.start) * ratio
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }
}

function advanceChapter() {
  const nextIdx = (activeStep.value + 1) % chapters.value.length
  selectChapter(nextIdx)
}

function playPanelEntrance(stepIndex: number) {
  if (!gsapInstance || isReducedMotionPreferred()) {
    return
  }

  const card = cardEls.value[stepIndex]
  if (!card) {
    return
  }

  const details = card.querySelectorAll<HTMLElement>('[data-step-detail]')
  if (details.length) {
    gsapInstance.fromTo(
      details,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        stagger: 0.045,
        ease: 'studioSnap',
        clearProps: 'transform,opacity',
        overwrite: 'auto',
      },
    )
  }

  if (stepIndex === 1 && treeConnectorRef.value) {
    gsapInstance.fromTo(
      treeConnectorRef.value,
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: 0.48, ease: 'studioSnap', overwrite: 'auto' },
    )
  }

  if (stepIndex === 2 && easingCurveRef.value) {
    gsapInstance.fromTo(
      easingCurveRef.value,
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: 0.65, ease: 'studioFlow', overwrite: 'auto' },
    )
    const guide = easingGuideRef.value ?? easingCurveRef.value
    if (easingBeadRef.value) {
      gsapInstance.fromTo(
        easingBeadRef.value,
        { opacity: 1 },
        {
          motionPath: {
            path: guide,
            align: guide,
            alignOrigin: [0.5, 0.5],
          },
          duration: 0.85,
          ease: 'power2.out',
          overwrite: 'auto',
        },
      )
    }
  }
}

watch(activeStep, (stepIdx) => {
  // On desktop pinned mode, ScrollTrigger scrubs the curves & card deck 1:1;
  // only trigger discrete entrance animations on unpinned mobile/tablet taps.
  if (isPinnedMode.value) {
    return
  }
  nextTick(() => {
    playPanelEntrance(stepIdx)
  })
})

async function initScrollShowcase() {
  if (!import.meta.client || !scrollSectionRef.value) {
    return
  }

  const studio = await loadGsapStudio()
  if (!studio || !scrollSectionRef.value) {
    return
  }

  const { gsap } = studio
  gsapInstance = gsap

  if (isReducedMotionPreferred()) {
    isPinnedMode.value = false
    return
  }

  // Ensure all 4 blueprint panels are laid out before ScrollTrigger & MotionPath measure them
  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
    isPinnedMode.value = true
    await nextTick()
  }

  mm?.revert()
  mm = gsap.matchMedia()

  // Desktop (>=1024px): crisp navbar-safe pinned ScrollTrigger stage with stacked card choreography
  mm.add('(min-width: 1024px)', () => {
    const section = scrollSectionRef.value
    const cards = cardEls.value.filter((el): el is HTMLElement => el !== null)
    const progressEl = progressFillRef.value

    if (!section || cards.length !== chapters.value.length) {
      return
    }

    isPinnedMode.value = true

    // Position all blueprint cards cleanly in a stacked deck inside the right column
    cards.forEach((card, i) => {
      gsap.set(card, {
        yPercent: i === 0 ? 0 : 12,
        scale: i === 0 ? 1 : 0.96,
        opacity: i === 0 ? 1 : 0,
        zIndex: i + 1,
        pointerEvents: i === 0 ? 'auto' : 'none',
      })
    })

    if (progressEl) {
      gsap.set(progressEl, { scaleY: 0, transformOrigin: 'top center' })
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        // Sit flush below the 72px sticky TopNavBar so nothing is ever overlapped
        start: 'top 72px',
        // ~350-400px per chapter transition: responsive, crisp, never sluggish
        end: '+=145%',
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const total = chapters.value.length
          const idx = Math.min(total - 1, Math.round(self.progress * (total - 1)))
          if (idx !== activeStep.value) {
            activeStep.value = idx
          }
          cards.forEach((c, i) => {
            c.style.pointerEvents = i === idx ? 'auto' : 'none'
          })
        },
      },
    })

    masterTl = tl

    // Smooth vertical progress bar synced 1:1 with scroll
    if (progressEl) {
      tl.to(progressEl, { scaleY: 1, duration: 3, ease: 'none' }, 0)
    }

    // Sequential cross-slide card transitions (0 -> 1 -> 2 -> 3)
    for (let i = 0; i < cards.length - 1; i += 1) {
      const current = cards[i]!
      const next = cards[i + 1]!
      const t = i

      // Outgoing card gently recedes back
      tl.to(
        current,
        {
          yPercent: -6,
          scale: 0.94,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        t + 0.1,
      )

      // Incoming card smoothly rises forward into focus
      tl.fromTo(
        next,
        { yPercent: 14, scale: 0.96, opacity: 0 },
        {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
        t + 0.1,
      )
    }

    // Scrub the easing curve drawing in during chapter 03 transition (t: 1.3 -> 2.1)
    if (easingCurveRef.value) {
      tl.fromTo(
        easingCurveRef.value,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.85, ease: 'none' },
        1.25,
      )
    }
    if (easingBeadRef.value && easingGuideRef.value) {
      tl.fromTo(
        easingBeadRef.value,
        { opacity: 0 },
        { opacity: 1, duration: 0.1, ease: 'none' },
        1.25,
      )
      tl.to(
        easingBeadRef.value,
        {
          motionPath: {
            path: easingGuideRef.value,
            align: easingGuideRef.value,
            alignOrigin: [0.5, 0.5],
          },
          duration: 0.85,
          ease: 'none',
        },
        1.25,
      )
    }

    // Scrub the modular tree connector draw during chapter 02 transition
    if (treeConnectorRef.value) {
      tl.fromTo(
        treeConnectorRef.value,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.65, ease: 'none' },
        0.35,
      )
    }

    return () => {
      masterTl = null
      isPinnedMode.value = false
      cards.forEach((card) => {
        gsap.set(card, { clearProps: 'all' })
      })
    }
  })

  // Mobile / Tablet (<1024px): natural unpinned flow with crisp click-tab animations
  mm.add('(max-width: 1023px)', () => {
    isPinnedMode.value = false
    masterTl = null
  })
}

onMounted(() => {
  nextTick(() => {
    void initScrollShowcase()
  })
})

onScopeDispose(() => {
  mm?.revert()
  mm = null
  masterTl = null
  gsapInstance = null
})

const tokenSwatches = computed(() =>
  locale.value === 'id'
    ? [
        { name: 'Paper', role: 'Latar utama', swatchClass: 'bg-paper' },
        { name: 'Accent', role: 'Fokus & aksi', swatchClass: 'bg-accent' },
        { name: 'Ink', role: 'Teks primer', swatchClass: 'bg-ink' },
        { name: 'Status', role: 'Sinyal siap', swatchClass: 'bg-status' },
      ]
    : [
        { name: 'Paper', role: 'Canvas base', swatchClass: 'bg-paper' },
        { name: 'Accent', role: 'Primary action', swatchClass: 'bg-accent' },
        { name: 'Ink', role: 'Primary copy', swatchClass: 'bg-ink' },
        { name: 'Status', role: 'Ready state', swatchClass: 'bg-status' },
      ],
)

const qualityChecks = computed(() =>
  locale.value === 'id'
    ? [
        { label: 'ESLint', meta: 'Aturan gaya & aksesibilitas', result: '0 error' },
        { label: 'Typecheck', meta: 'vue-tsc ketat', result: 'Valid' },
        { label: 'Nuxt Build', meta: 'Bundle SSR & statis', result: 'Lolos' },
        { label: 'Vitest Suite', meta: 'Uji unit & kontrak API', result: '100%' },
      ]
    : [
        { label: 'ESLint', meta: 'Code style & accessibility', result: '0 errors' },
        { label: 'Typecheck', meta: 'Strict vue-tsc pass', result: 'Valid' },
        { label: 'Nuxt Build', meta: 'SSR & static bundle', result: 'Ready' },
        { label: 'Vitest Suite', meta: 'Unit & API contracts', result: '100%' },
      ],
)

const motionSafeguards = computed(() =>
  locale.value === 'id'
    ? [
        { icon: 'cpu' as AppIconName, title: 'GPU Composited', detail: 'Transform & opacity saja' },
        { icon: 'compass' as AppIconName, title: 'Fokus Jelas', detail: 'Navigasi keyboard penuh' },
        { icon: 'shield-check' as AppIconName, title: 'Reduced Motion', detail: 'Hormat preferensi OS' },
      ]
    : [
        { icon: 'cpu' as AppIconName, title: 'GPU Composited', detail: 'Transform & opacity only' },
        { icon: 'compass' as AppIconName, title: 'Clear Focus', detail: 'Full keyboard support' },
        { icon: 'shield-check' as AppIconName, title: 'Reduced Motion', detail: 'Respects OS setting' },
      ],
)
</script>

<template>
  <section
    id="how-i-build"
    ref="scrollSectionRef"
    aria-labelledby="shape-stage-heading"
    class="relative flex items-center overflow-x-clip border-b border-line bg-surface-sunken/50 py-14 sm:py-20 lg:min-h-[calc(100dvh-72px)] lg:py-10"
  >
    <div class="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      <!-- Left: Editorial Header, Active Summary & Scroll Progress Rail + Step List -->
      <div class="space-y-6 lg:col-span-5">
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-3">
            <p class="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-accent">
              <span
                class="inline-block size-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{{ locale === 'id' ? 'Cara Saya Membangun' : 'How I Build' }}</span>
            </p>
            <span class="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted tabular-nums">
              {{ activeChapter.index }} / 0{{ chapters.length }}
            </span>
          </div>
          <h2
            id="shape-stage-heading"
            class="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.75rem]"
          >
            {{ locale === 'id' ? 'Dari ide mentah jadi sistem yang hidup.' : 'From raw idea to living system.' }}
          </h2>
        </div>

        <!-- Scroll-synced Stepper Rail (Vertical on desktop, 2x2 grid on mobile) -->
        <div class="relative flex gap-4">
          <!-- Crisp vertical scroll-progress rail on desktop -->
          <div
            aria-hidden="true"
            class="relative hidden w-1 shrink-0 overflow-hidden rounded-full bg-line lg:block"
          >
            <div
              ref="progressFillRef"
              class="size-full rounded-full bg-accent"
              :style="!isPinnedMode ? { transform: `scaleY(${(activeStep + 1) / chapters.length})`, transformOrigin: 'top center' } : undefined"
            />
          </div>

          <div
            ref="tablistRef"
            role="tablist"
            :aria-label="locale === 'id' ? 'Tahapan proses' : 'Process chapters'"
            class="grid flex-1 grid-cols-2 gap-2.5 lg:grid-cols-1 lg:gap-2"
          >
            <button
              v-for="(chapter, idx) in chapters"
              :id="`process-tab-${chapter.index}`"
              :key="chapter.index"
              type="button"
              role="tab"
              :aria-selected="activeStep === idx"
              :aria-controls="`process-panel-${chapter.index}`"
              :tabindex="activeStep === idx ? 0 : -1"
              class="group flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-250 ease-expo lg:px-4 lg:py-3"
              :class="
                activeStep === idx
                  ? 'border-accent bg-surface shadow-[0_8px_24px_rgba(29,78,216,0.1)]'
                  : 'border-transparent bg-transparent text-ink-muted hover:border-line hover:bg-surface/60 hover:text-ink'
              "
              @click="selectChapter(idx)"
              @keydown="handleTabKeydown($event, idx)"
            >
              <div class="flex min-w-0 items-center gap-3">
                <span
                  class="inline-flex size-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold tabular-nums transition-colors duration-200"
                  :class="
                    activeStep === idx
                      ? 'bg-accent text-white dark:text-[#0b0f19]'
                      : 'bg-surface-sunken text-ink-muted group-hover:text-ink'
                  "
                >
                  {{ chapter.index }}
                </span>
                <div class="min-w-0">
                  <p
                    class="truncate font-display text-xs font-bold sm:text-sm"
                    :class="activeStep === idx ? 'text-ink' : 'text-ink-secondary group-hover:text-ink'"
                  >
                    {{ chapter.title }}
                  </p>
                  <p
                    v-if="activeStep === idx"
                    class="mt-0.5 hidden line-clamp-2 text-xs leading-relaxed text-ink-secondary lg:block"
                  >
                    {{ chapter.desc }}
                  </p>
                </div>
              </div>
              <span
                class="hidden shrink-0 text-[11px] font-semibold lg:inline"
                :class="activeStep === idx ? 'text-accent' : 'text-ink-faint'"
              >
                {{ chapter.tag }}
              </span>
            </button>
          </div>
        </div>

        <!-- Compact Active Description for Mobile/Tablet -->
        <div class="rounded-2xl border border-line bg-surface p-4 lg:hidden">
          <div class="flex items-center justify-between gap-2">
            <BaseBadge tone="accent">
              {{ activeChapter.tag }}
            </BaseBadge>
            <span class="text-xs font-semibold text-ink-muted tabular-nums">
              {{ activeStep + 1 }} / {{ chapters.length }}
            </span>
          </div>
          <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {{ activeChapter.desc }}
          </p>
        </div>

        <!-- Scroll Hint -->
        <p class="hidden items-center gap-2 text-xs font-medium text-ink-muted lg:flex">
          <AppIcon
            name="arrow-up"
            :size="13"
            class="rotate-180 text-accent"
          />
          <span>{{ locale === 'id' ? 'Scroll perlahan atau klik tahap untuk melihat blueprint' : 'Scroll smoothly or click a step to inspect each blueprint' }}</span>
        </p>
      </div>

      <!-- Right: Stacked Engineering Blueprint Deck (Scroll-scrubbed on desktop, tab-switched on mobile) -->
      <div
        ref="cardStackRef"
        class="relative lg:col-span-7"
        :class="isPinnedMode ? 'lg:grid lg:grid-cols-1 lg:grid-rows-1' : ''"
      >
        <div
          v-for="(chapter, idx) in chapters"
          v-show="isPinnedMode || activeStep === idx"
          :id="`process-panel-${chapter.index}`"
          :key="chapter.index"
          :ref="(el) => setCardEl(el, idx)"
          role="tabpanel"
          :aria-labelledby="`process-tab-${chapter.index}`"
          :hidden="!isPinnedMode && activeStep !== idx"
          :tabindex="activeStep === idx ? 0 : -1"
          class="rounded-3xl border border-line bg-surface p-5 shadow-[0_18px_48px_rgba(23,23,23,0.06)] will-change-transform sm:p-7"
          :class="isPinnedMode ? 'lg:col-start-1 lg:row-start-1' : ''"
        >
          <!-- Blueprint Header -->
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div class="flex items-center gap-3">
              <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                <AppIcon
                  :name="chapter.icon"
                  :active="true"
                  :size="18"
                />
              </div>
              <div>
                <p class="font-display text-sm font-bold tracking-[-0.015em] text-ink sm:text-base">
                  {{ chapter.artifactLabel }}
                </p>
                <p class="text-xs text-ink-muted">
                  {{ chapter.artifactMeta }}
                </p>
              </div>
            </div>

            <BaseBadge
              :tone="idx === 3 ? 'success' : 'accent'"
              dot
            >
              {{ chapter.statusText }}
            </BaseBadge>
          </div>

          <!-- Stage-Specific Engineering Artifact Canvas -->
          <div class="mt-5 rounded-2xl border border-line bg-surface-sunken/65 p-4 sm:p-5">
            <!-- 01: Design Tokens, Typography Scale & Grid Wireframe -->
            <div
              v-if="idx === 0"
              class="space-y-3"
            >
              <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div
                  v-for="swatch in tokenSwatches"
                  :key="swatch.name"
                  data-step-detail
                  class="rounded-xl border border-line bg-surface p-2.5"
                >
                  <div
                    class="h-7 w-full rounded-lg border border-line"
                    :class="swatch.swatchClass"
                  />
                  <p class="mt-2 font-display text-xs font-bold text-ink">
                    {{ swatch.name }}
                  </p>
                  <p class="text-[11px] text-ink-muted">
                    {{ swatch.role }}
                  </p>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div
                  data-step-detail
                  class="rounded-xl border border-line bg-surface p-3.5 sm:col-span-7"
                >
                  <p class="text-[11px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                    {{ locale === 'id' ? 'Skala Tipografi' : 'Type Hierarchy' }}
                  </p>
                  <div class="mt-2.5 space-y-2">
                    <div class="flex items-baseline justify-between gap-2 border-b border-line pb-1.5">
                      <span class="font-display text-base font-extrabold tracking-[-0.02em] text-ink">
                        Bricolage Display
                      </span>
                      <span class="text-[11px] font-semibold text-accent-ink tabular-nums">
                        48px / 800
                      </span>
                    </div>
                    <div class="flex items-baseline justify-between gap-2 border-b border-line pb-1.5">
                      <span class="font-sans text-sm font-semibold text-ink-secondary">
                        Plus Jakarta Sans
                      </span>
                      <span class="text-[11px] font-semibold text-ink-muted tabular-nums">
                        16px / 500
                      </span>
                    </div>
                    <div class="flex items-baseline justify-between gap-2">
                      <span class="font-sans text-xs font-medium text-ink-muted">
                        {{ locale === 'id' ? 'Angka sejajar & terukur' : 'Aligned tabular metrics' }}
                      </span>
                      <span class="text-[11px] font-semibold text-ink-muted tabular-nums">
                        01 · 02 · 03
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  data-step-detail
                  class="rounded-xl border border-line bg-surface p-3.5 sm:col-span-5"
                >
                  <p class="text-[11px] font-semibold tracking-[0.08em] uppercase text-ink-muted">
                    {{ locale === 'id' ? 'Wireframe 12-Kolom' : '12-Col Wireframe' }}
                  </p>
                  <div class="mt-2.5 space-y-2">
                    <div class="h-3 w-full rounded border border-line bg-surface-sunken" />
                    <div class="grid grid-cols-12 gap-1.5">
                      <div class="col-span-7 h-10 rounded-lg border border-line bg-accent-soft" />
                      <div class="col-span-5 h-10 rounded-lg border border-line bg-surface-sunken" />
                    </div>
                    <div class="grid grid-cols-3 gap-1.5">
                      <div class="h-5 rounded border border-line bg-surface-sunken" />
                      <div class="h-5 rounded border border-line bg-surface-sunken" />
                      <div class="h-5 rounded border border-line bg-surface-sunken" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 02: Modular Component & Composable Architecture Tree -->
            <div
              v-else-if="idx === 1"
              class="space-y-3"
            >
              <div
                data-step-detail
                class="mx-auto flex max-w-xs items-center justify-between rounded-xl border border-accent/30 bg-accent-soft/70 px-3.5 py-2.5"
              >
                <div class="flex items-center gap-2">
                  <AppIcon
                    name="browsers"
                    :active="true"
                    :size="16"
                    class="text-accent-ink"
                  />
                  <span class="font-display text-xs font-bold text-ink">
                    pages/index.vue
                  </span>
                </div>
                <BaseBadge tone="accent">
                  Entry
                </BaseBadge>
              </div>

              <!-- Animated DrawSVG Tree Connector -->
              <svg
                viewBox="0 0 240 20"
                class="mx-auto block h-5 w-60"
                aria-hidden="true"
              >
                <path
                  :ref="setTreeConnectorRef"
                  d="M 120 0 L 120 10 M 56 10 L 184 10 M 56 10 L 56 20 M 184 10 L 184 20"
                  fill="none"
                  stroke="var(--color-accent)"
                  stroke-width="1.75"
                  stroke-linecap="round"
                />
              </svg>

              <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div
                  data-step-detail
                  class="rounded-xl border border-line bg-surface p-3.5"
                >
                  <div class="flex items-center justify-between border-b border-line pb-2">
                    <span class="font-display text-xs font-bold text-ink">
                      {{ locale === 'id' ? 'Modul Fitur' : 'Feature Modules' }}
                    </span>
                    <span class="text-[11px] font-semibold text-ink-muted tabular-nums">
                      3x
                    </span>
                  </div>
                  <ul class="mt-2.5 space-y-2">
                    <li class="flex items-center justify-between text-xs text-ink-secondary">
                      <span class="inline-flex items-center gap-1.5 font-medium">
                        <AppIcon
                          name="layout"
                          :size="14"
                          class="text-accent"
                        />
                        BentoHero
                      </span>
                      <span class="text-[11px] text-ink-muted">Section</span>
                    </li>
                    <li class="flex items-center justify-between text-xs text-ink-secondary">
                      <span class="inline-flex items-center gap-1.5 font-medium">
                        <AppIcon
                          name="folder-notch"
                          :size="14"
                          class="text-accent"
                        />
                        ProjectBento
                      </span>
                      <span class="text-[11px] text-ink-muted">Grid</span>
                    </li>
                    <li class="flex items-center justify-between text-xs text-ink-secondary">
                      <span class="inline-flex items-center gap-1.5 font-medium">
                        <AppIcon
                          name="package"
                          :size="14"
                          class="text-accent"
                        />
                        Capabilities
                      </span>
                      <span class="text-[11px] text-ink-muted">Cards</span>
                    </li>
                  </ul>
                </div>

                <div
                  data-step-detail
                  class="rounded-xl border border-line bg-surface p-3.5"
                >
                  <div class="flex items-center justify-between border-b border-line pb-2">
                    <span class="font-display text-xs font-bold text-ink">
                      {{ locale === 'id' ? 'Composable & Data' : 'Composables & Data' }}
                    </span>
                    <span class="text-[11px] font-semibold text-accent-ink tabular-nums">
                      Typed
                    </span>
                  </div>
                  <ul class="mt-2.5 space-y-2">
                    <li class="flex items-center justify-between text-xs text-ink-secondary">
                      <span class="inline-flex items-center gap-1.5 font-medium">
                        <AppIcon
                          name="database"
                          :size="14"
                          class="text-accent"
                        />
                        usePortfolioData
                      </span>
                      <span class="text-[11px] text-ink-muted">SSR</span>
                    </li>
                    <li class="flex items-center justify-between text-xs text-ink-secondary">
                      <span class="inline-flex items-center gap-1.5 font-medium">
                        <AppIcon
                          name="translate"
                          :size="14"
                          class="text-accent"
                        />
                        useLocale
                      </span>
                      <span class="text-[11px] text-ink-muted">ID / EN</span>
                    </li>
                    <li class="flex items-center justify-between text-xs text-ink-secondary">
                      <span class="inline-flex items-center gap-1.5 font-medium">
                        <AppIcon
                          name="git-branch"
                          :size="14"
                          class="text-accent"
                        />
                        useTablistNav
                      </span>
                      <span class="text-[11px] text-ink-muted">ARIA</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div
                data-step-detail
                class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5"
              >
                <span class="text-xs font-semibold text-ink-muted">
                  {{ locale === 'id' ? 'Primitif UI Terpakai Ulang' : 'Shared UI Primitives' }}
                </span>
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="rounded-lg border border-line bg-surface-sunken px-2.5 py-1 text-[11px] font-semibold text-ink">
                    BaseCard
                  </span>
                  <span class="rounded-lg border border-line bg-surface-sunken px-2.5 py-1 text-[11px] font-semibold text-ink">
                    BaseBadge
                  </span>
                  <span class="rounded-lg border border-line bg-surface-sunken px-2.5 py-1 text-[11px] font-semibold text-ink">
                    AppIcon
                  </span>
                </div>
              </div>
            </div>

            <!-- 03: Motion Choreography Curve & Performance Budget -->
            <div
              v-else-if="idx === 2"
              class="space-y-3"
            >
              <div
                data-step-detail
                class="rounded-xl border border-line bg-surface p-4"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p class="font-display text-xs font-bold text-ink">
                      {{ locale === 'id' ? 'Kurva Gerak Studio' : 'Studio Easing Curve' }}
                    </p>
                    <p class="text-[11px] text-ink-muted tabular-nums">
                      cubic-bezier(0.16, 1, 0.3, 1)
                    </p>
                  </div>
                  <span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent-ink tabular-nums">
                    16.6ms · 60 FPS
                  </span>
                </div>

                <svg
                  viewBox="0 0 320 96"
                  class="mt-3 h-24 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <!-- Coordinate reference grid -->
                  <line
                    x1="16"
                    y1="16"
                    x2="304"
                    y2="16"
                    stroke="var(--color-line)"
                    stroke-width="1"
                  />
                  <line
                    x1="16"
                    y1="48"
                    x2="304"
                    y2="48"
                    stroke="var(--color-line)"
                    stroke-width="1"
                    stroke-dasharray="3 4"
                  />
                  <line
                    x1="16"
                    y1="80"
                    x2="304"
                    y2="80"
                    stroke="var(--color-line)"
                    stroke-width="1"
                  />
                  <line
                    x1="16"
                    y1="80"
                    x2="304"
                    y2="16"
                    stroke="var(--color-line-strong)"
                    stroke-width="1"
                    stroke-dasharray="4 4"
                  />

                  <!-- Faint static guide curve (used for MotionPath alignment) -->
                  <path
                    :ref="setEasingGuideRef"
                    d="M 16 80 C 62 16, 102 16, 304 16"
                    fill="none"
                    stroke="var(--color-accent)"
                    stroke-opacity="0.18"
                    stroke-width="2"
                    stroke-linecap="round"
                  />

                  <!-- Scroll-drawn expo-out easing trajectory -->
                  <path
                    :ref="setEasingCurveRef"
                    d="M 16 80 C 62 16, 102 16, 304 16"
                    fill="none"
                    stroke="var(--color-accent)"
                    stroke-width="2.75"
                    stroke-linecap="round"
                  />

                  <!-- Start & Settle anchor points -->
                  <circle
                    cx="16"
                    cy="80"
                    r="4"
                    fill="var(--color-surface)"
                    stroke="var(--color-accent)"
                    stroke-width="2"
                  />
                  <circle
                    cx="304"
                    cy="16"
                    r="4"
                    fill="var(--color-accent)"
                  />

                  <!-- Live scroll-scrubbed bead riding the actual easing curve -->
                  <circle
                    :ref="setEasingBeadRef"
                    cx="16"
                    cy="80"
                    r="6"
                    fill="var(--color-accent)"
                    stroke="var(--color-surface)"
                    stroke-width="2.5"
                  />
                </svg>
              </div>

              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div
                  v-for="item in motionSafeguards"
                  :key="item.title"
                  data-step-detail
                  class="rounded-xl border border-line bg-surface p-3"
                >
                  <div class="flex items-center justify-between gap-2">
                    <AppIcon
                      :name="item.icon"
                      :active="true"
                      :size="16"
                      class="text-accent"
                    />
                    <BaseBadge tone="success">
                      OK
                    </BaseBadge>
                  </div>
                  <p class="mt-2 font-display text-xs font-bold text-ink">
                    {{ item.title }}
                  </p>
                  <p class="mt-0.5 text-[11px] text-ink-muted">
                    {{ item.detail }}
                  </p>
                </div>
              </div>
            </div>

            <!-- 04: Production Quality Gate & Delivery Checklist -->
            <div
              v-else
              class="space-y-3"
            >
              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div
                  v-for="check in qualityChecks"
                  :key="check.label"
                  data-step-detail
                  class="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3.5"
                >
                  <div class="flex items-center gap-2.5">
                    <AppIcon
                      name="check-circle"
                      :active="true"
                      :size="18"
                      class="text-status"
                    />
                    <div>
                      <p class="font-display text-xs font-bold text-ink">
                        {{ check.label }}
                      </p>
                      <p class="text-[11px] text-ink-muted">
                        {{ check.meta }}
                      </p>
                    </div>
                  </div>
                  <BaseBadge
                    tone="success"
                    class="tabular-nums"
                  >
                    {{ check.result }}
                  </BaseBadge>
                </div>
              </div>

              <div
                data-step-detail
                class="grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface py-3 text-center"
              >
                <div class="px-2">
                  <p class="font-display text-base font-extrabold text-ink tabular-nums sm:text-lg">
                    &lt; 1.2s
                  </p>
                  <p class="text-[11px] font-medium text-ink-muted">
                    Target LCP
                  </p>
                </div>
                <div class="px-2">
                  <p class="font-display text-base font-extrabold text-ink tabular-nums sm:text-lg">
                    0.00
                  </p>
                  <p class="text-[11px] font-medium text-ink-muted">
                    Layout Shift
                  </p>
                </div>
                <div class="px-2">
                  <p class="font-display text-base font-extrabold text-status tabular-nums sm:text-lg">
                    AA+
                  </p>
                  <p class="text-[11px] font-medium text-ink-muted">
                    {{ locale === 'id' ? 'Kontras' : 'Contrast' }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Blueprint Footer -->
          <div class="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
            <p class="text-xs font-medium text-ink-muted">
              {{ chapter.deliverable }}
            </p>
            <button
              type="button"
              class="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface-sunken px-4 text-xs font-semibold text-ink transition-colors duration-200 ease-expo hover:border-line-strong hover:bg-surface-hover"
              @click="advanceChapter"
            >
              <span>{{ idx === chapters.length - 1 ? (locale === 'id' ? 'Ulangi dari 01' : 'Back to 01') : (locale === 'id' ? 'Tahap berikutnya' : 'Next stage') }}</span>
              <AppIcon
                name="arrow-right"
                :size="14"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

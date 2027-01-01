<script setup lang="ts">
import type { PersonalPhoto } from '~~/shared/types/portfolio'

const { profile, personal, education, principles, stackItems } = usePortfolioData()
const { copy, locale } = useLocale()
const isDev = import.meta.dev

usePortfolioSeo(undefined, 'about')
useGsapMotion()

const activeLightboxPhoto = ref<PersonalPhoto | null>(null)

function openLightbox(photo: PersonalPhoto) {
  activeLightboxPhoto.value = photo
}

function closeLightbox() {
  activeLightboxPhoto.value = null
}

const snapshotStats = computed(() =>
  locale.value === 'id'
    ? [
        { label: 'Basis', value: profile.value.location.split(',')[0] || profile.value.location },
        { label: 'Peran', value: 'Frontend & Product' },
        { label: 'Pendidikan', value: `${education.value.length} Rekam` },
        { label: 'Teknologi', value: `${stackItems.value.length} Tools` },
      ]
    : [
        { label: 'Base', value: profile.value.location.split(',')[0] || profile.value.location },
        { label: 'Role', value: 'Frontend & Product' },
        { label: 'Academic', value: `${education.value.length} Tracks` },
        { label: 'Toolkit', value: `${stackItems.value.length} Tools` },
      ],
)

const sectionAnchors = computed(() =>
  locale.value === 'id'
    ? [
        { id: 'story', label: 'Cerita' },
        ...(personal.value.gallery.length > 0 || isDev ? [{ id: 'gallery', label: 'Galeri' }] : []),
        { id: 'education', label: 'Pendidikan' },
        { id: 'principles', label: 'Prinsip' },
        { id: 'toolkit', label: 'Teknologi' },
      ]
    : [
        { id: 'story', label: 'Story' },
        ...(personal.value.gallery.length > 0 || isDev ? [{ id: 'gallery', label: 'Gallery' }] : []),
        { id: 'education', label: 'Education' },
        { id: 'principles', label: 'Principles' },
        { id: 'toolkit', label: 'Toolkit' },
      ],
)

const stackGroups = computed(() => [
  {
    id: 'frontend',
    label: copy.value.stackSnapshot.frontendLabel,
    items: stackItems.value.filter(item => item.layer === 'frontend'),
  },
  {
    id: 'backend',
    label: copy.value.stackSnapshot.backendLabel,
    items: stackItems.value.filter(item => item.layer === 'backend'),
  },
  {
    id: 'infra',
    label: copy.value.stackSnapshot.infraLabel,
    items: stackItems.value.filter(item => item.layer === 'infra'),
  },
])

function scrollToAnchor(id: string) {
  if (!import.meta.client) {
    return
  }
  const el = document.getElementById(id)
  if (!el) {
    return
  }
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <article class="bg-paper">
    <!-- Editorial Split Hero Band -->
    <header class="border-b border-line bg-surface-sunken py-10 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <BaseButton
            to="/"
            variant="secondary"
            size="sm"
          >
            <AppIcon
              name="arrow-left"
              :size="14"
            />
            <span>{{ copy.about.backHome }}</span>
          </BaseButton>

          <BaseBadge
            :tone="profile.availableForWork ? 'success' : 'neutral'"
            dot
          >
            {{ profile.availableForWork ? copy.hero.available : copy.hero.unavailable }}
          </BaseBadge>
        </div>

        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="space-y-6 lg:col-span-7">
            <div
              data-gsap-hero
              class="flex flex-wrap items-center gap-2"
            >
              <BaseBadge tone="accent">
                {{ copy.about.seoTitle }}
              </BaseBadge>
              <BaseBadge tone="neutral">
                {{ profile.location }}
              </BaseBadge>
            </div>

            <h1
              data-gsap-hero
              class="font-display text-[clamp(2.45rem,5.4vw,4.45rem)] font-extrabold leading-[1.01] tracking-[-0.04em] text-ink"
            >
              {{ personal.headline }}
            </h1>

            <p
              data-gsap-hero
              class="max-w-[56ch] text-base leading-[1.75] text-ink-secondary sm:text-xl"
            >
              {{ personal.intro }}
            </p>

            <!-- Interests pills -->
            <div
              v-if="personal.interests.length > 0"
              data-gsap-hero
              class="space-y-2 pt-1"
            >
              <p class="text-[11px] font-bold tracking-[0.1em] uppercase text-ink-muted">
                {{ copy.about.interestsLabel }}
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="interest in personal.interests"
                  :key="interest"
                  class="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
                >
                  {{ interest }}
                </span>
              </div>
            </div>

            <div
              data-gsap-hero
              class="flex flex-wrap items-center gap-3 pt-2"
            >
              <BaseButton
                to="/#projects"
                variant="primary"
              >
                <span>{{ copy.hero.exploreCaseStudies }}</span>
                <AppIcon
                  name="arrow-right"
                  :size="15"
                />
              </BaseButton>
              <BaseButton
                to="/articles"
                variant="secondary"
              >
                <AppIcon
                  name="book-open-text"
                  :size="15"
                />
                <span>{{ copy.nav.articles }}</span>
              </BaseButton>
            </div>
          </div>

          <!-- Balanced Framed 4:5 Portrait -->
          <div
            data-gsap-hero-visual
            data-gsap-parallax="-18"
            class="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[400px]"
          >
            <figure class="relative space-y-3">
              <!-- Subtle geometric offset accent frame -->
              <div
                aria-hidden="true"
                class="pointer-events-none absolute -right-3 -bottom-3 hidden size-full rounded-[2rem] border border-accent/25 bg-accent-soft/50 sm:block"
              />

              <div class="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_22px_56px_rgba(23,23,23,0.08)]">
                <img
                  v-if="personal.portraitUrl"
                  :src="personal.portraitUrl"
                  :alt="personal.portraitAlt || profile.name"
                  class="size-full object-cover"
                >
                <div
                  v-else
                  class="flex size-full flex-col items-center justify-center gap-3 bg-accent-soft/70 p-8 text-center"
                >
                  <span class="font-display text-6xl font-extrabold tracking-tight text-accent">
                    {{ profile.monogram }}
                  </span>
                  <span class="text-sm font-semibold text-ink">
                    {{ profile.name }}
                  </span>
                  <span
                    v-if="isDev"
                    class="max-w-[26ch] text-xs leading-relaxed text-ink-muted"
                  >
                    {{ copy.about.portraitEmptyHint }}
                  </span>
                </div>

                <!-- Crisp frosted footer chip inside portrait -->
                <div class="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 rounded-2xl border border-line/80 bg-surface/90 px-4 py-2.5 backdrop-blur-sm">
                  <div class="min-w-0">
                    <p class="truncate font-display text-sm font-bold text-ink">
                      {{ profile.name }}
                    </p>
                    <p class="truncate text-[11px] font-medium text-ink-muted">
                      {{ profile.role }}
                    </p>
                  </div>
                  <span class="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-accent-ink">
                    @{{ profile.handle }}
                  </span>
                </div>
              </div>

              <figcaption
                v-if="personal.portraitCaption"
                class="relative text-center text-xs font-medium text-ink-muted"
              >
                {{ personal.portraitCaption }}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </header>

    <!-- Hairline Editorial Snapshot Strip -->
    <section
      aria-label="Ringkasan profil"
      class="border-b border-line bg-paper"
    >
      <div
        data-gsap-stagger
        class="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-line px-5 sm:px-8 lg:grid-cols-4 lg:divide-y-0"
      >
        <div
          v-for="item in snapshotStats"
          :key="item.label"
          data-gsap-item
          class="px-4 py-6 text-center sm:px-6 sm:py-7"
        >
          <p class="text-[11px] font-bold tracking-[0.1em] uppercase text-ink-muted">
            {{ item.label }}
          </p>
          <p class="mt-1 font-display text-lg font-extrabold tracking-[-0.02em] text-ink tabular-nums sm:text-xl">
            {{ item.value }}
          </p>
        </div>
      </div>
    </section>

    <!-- Main Editorial Content with Jump Anchor Rail -->
    <div class="mx-auto max-w-6xl space-y-20 px-5 py-14 sm:space-y-24 sm:px-8 sm:py-20">
      <!-- Story + Manifesto Pull Quote -->
      <section
        id="story"
        class="scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div class="space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <div class="space-y-1.5">
            <p class="text-xs font-bold tracking-[0.12em] uppercase text-accent">
              {{ copy.about.storyLabel }}
            </p>
            <h2 class="font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-3xl">
              {{ copy.about.heading }}
            </h2>
          </div>

          <!-- Quick section jump links -->
          <nav
            :aria-label="locale === 'id' ? 'Navigasi halaman Tentang' : 'About page sections'"
            class="flex flex-wrap gap-1.5 lg:flex-col lg:items-start"
          >
            <button
              v-for="anchor in sectionAnchors"
              :key="anchor.id"
              type="button"
              class="cursor-pointer rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
              @click="scrollToAnchor(anchor.id)"
            >
              {{ anchor.label }}
            </button>
          </nav>
        </div>

        <div
          data-gsap-reveal="up"
          class="space-y-7 lg:col-span-8"
        >
          <blockquote class="rounded-3xl border border-line border-l-4 border-l-accent bg-surface-sunken/70 p-6 sm:p-8">
            <p class="font-display text-xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-2xl">
              “{{ copy.about.manifesto }}”
            </p>
          </blockquote>

          <div
            v-if="personal.storyParagraphs.length > 0"
            class="max-w-[65ch] space-y-5"
          >
            <p
              v-for="(paragraph, idx) in personal.storyParagraphs"
              :key="idx"
              class="text-base leading-[1.82] text-ink-secondary sm:text-lg"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>
      </section>

      <!-- Curated Personal Gallery -->
      <section
        v-if="personal.gallery.length > 0 || isDev"
        id="gallery"
        class="scroll-mt-24 space-y-8 border-t border-line pt-14"
      >
        <div
          data-gsap-reveal="up"
          class="flex flex-wrap items-end justify-between gap-4"
        >
          <div class="space-y-1.5">
            <p class="text-xs font-bold tracking-[0.12em] uppercase text-accent">
              {{ copy.about.galleryLabel }}
            </p>
            <h2 class="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
              {{ locale === 'id' ? 'Momen & Dokumentasi Pribadi' : 'Moments & Personal Snapshots' }}
            </h2>
          </div>
          <span
            v-if="personal.gallery.length > 0"
            class="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink-muted tabular-nums"
          >
            {{ personal.gallery.length }} {{ locale === 'id' ? 'foto' : 'photos' }}
          </span>
        </div>

        <div
          v-if="personal.gallery.length > 0"
          data-gsap-stagger
          class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <button
            v-for="(photo, idx) in personal.gallery"
            :key="photo.id"
            type="button"
            data-gsap-item
            class="group cursor-pointer overflow-hidden rounded-3xl border border-line bg-surface text-left transition-all duration-300 ease-expo hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_rgba(29,78,216,0.08)]"
            :class="idx === 0 && personal.gallery.length >= 3 ? 'sm:col-span-2 lg:col-span-2' : ''"
            @click="openLightbox(photo)"
          >
            <div
              class="w-full overflow-hidden bg-surface-sunken"
              :class="idx === 0 && personal.gallery.length >= 3 ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/3]'"
            >
              <img
                :src="photo.src"
                :alt="photo.alt"
                loading="lazy"
                class="size-full object-cover transition-transform duration-500 ease-expo group-hover:scale-[1.04]"
              >
            </div>
            <div
              v-if="photo.caption || photo.tag"
              class="flex items-start justify-between gap-3 p-5"
            >
              <div class="space-y-1.5">
                <BaseBadge
                  v-if="photo.tag"
                  tone="accent"
                >
                  {{ photo.tag }}
                </BaseBadge>
                <p
                  v-if="photo.caption"
                  class="text-sm font-medium leading-snug text-ink-secondary"
                >
                  {{ photo.caption }}
                </p>
              </div>
              <span class="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface-sunken text-ink-muted transition-colors group-hover:border-accent group-hover:text-accent">
                <AppIcon
                  name="arrow-up-right"
                  :size="14"
                />
              </span>
            </div>
          </button>
        </div>

        <BaseCard
          v-else-if="isDev"
          variant="sunken"
          padding="lg"
          class="border-dashed text-center"
        >
          <span class="inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink-muted shadow-xs">
            <AppIcon
              name="image"
              :size="20"
            />
          </span>
          <p class="mt-3 text-sm font-semibold text-ink">
            {{ copy.about.galleryEmptyTitle }}
          </p>
          <p class="mt-1 text-xs text-ink-muted">
            {{ copy.about.galleryEmptyHint }}
          </p>
        </BaseCard>
      </section>

      <!-- Academic & Community Timeline -->
      <section
        id="education"
        class="scroll-mt-24 space-y-8 border-t border-line pt-14"
      >
        <div
          data-gsap-reveal="up"
          class="space-y-1.5"
        >
          <p class="text-xs font-bold tracking-[0.12em] uppercase text-accent">
            {{ copy.about.educationLabel }}
          </p>
          <h2 class="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            {{ locale === 'id' ? 'Perjalanan Akademik & Komunitas' : 'Academic & Community Track' }}
          </h2>
        </div>

        <div
          data-gsap-stagger
          class="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface"
        >
          <div
            v-for="edu in education"
            :key="edu.degree"
            data-gsap-item
            class="grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-surface-sunken/50 sm:grid-cols-12 sm:items-start sm:gap-6 sm:p-7"
          >
            <div class="sm:col-span-3">
              <BaseBadge
                tone="accent"
                class="tabular-nums"
              >
                {{ edu.period }}
              </BaseBadge>
            </div>
            <div class="space-y-1.5 sm:col-span-9">
              <h3 class="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink sm:text-xl">
                {{ edu.degree }}
              </h3>
              <p class="text-xs font-semibold text-ink-muted">
                {{ edu.institution }}
              </p>
              <p class="pt-0.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {{ edu.detail }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Engineering Principles -->
      <section
        id="principles"
        class="scroll-mt-24 space-y-8 border-t border-line pt-14"
      >
        <div
          data-gsap-reveal="up"
          class="space-y-1.5"
        >
          <p class="text-xs font-bold tracking-[0.12em] uppercase text-accent">
            {{ copy.about.principlesLabel }}
          </p>
          <h2 class="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            {{ copy.principles.heading }}
          </h2>
        </div>

        <div
          data-gsap-stagger
          class="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <BaseCard
            v-for="item in principles"
            :key="item.index"
            data-gsap-item
            interactive
            padding="lg"
            class="flex flex-col justify-between gap-4"
          >
            <div class="flex items-center justify-between">
              <span class="inline-flex size-10 items-center justify-center rounded-2xl bg-accent-soft font-display text-sm font-extrabold text-accent-ink tabular-nums">
                {{ item.index }}
              </span>
              <AppIcon
                :name="item.icon"
                :active="true"
                :size="18"
                class="text-accent"
              />
            </div>
            <div class="space-y-2">
              <h3 class="font-display text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
                {{ item.title }}
              </h3>
              <p class="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {{ item.description }}
              </p>
            </div>
          </BaseCard>
        </div>
      </section>

      <!-- Grouped Daily Toolkit -->
      <section
        id="toolkit"
        class="scroll-mt-24 space-y-8 border-t border-line pt-14"
      >
        <div
          data-gsap-reveal="up"
          class="space-y-1.5"
        >
          <p class="text-xs font-bold tracking-[0.12em] uppercase text-accent">
            {{ copy.about.toolkitLabel }}
          </p>
          <h2 class="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            {{ copy.stackSnapshot.heading }}
          </h2>
        </div>

        <div
          data-gsap-stagger
          class="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          <BaseCard
            v-for="group in stackGroups"
            :key="group.id"
            data-gsap-item
            class="space-y-4"
          >
            <h3 class="border-b border-line pb-3 text-xs font-bold tracking-[0.08em] uppercase text-ink-muted">
              {{ group.label }}
            </h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="skill in group.items"
                :key="skill.id"
                class="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-sunken px-3 py-1.5 text-xs font-medium text-ink-secondary"
              >
                <AppIcon
                  :name="skill.icon"
                  :size="13"
                  class="text-accent"
                />
                <span>{{ skill.name }}</span>
              </span>
            </div>
          </BaseCard>
        </div>
      </section>
    </div>

    <SectionShapeDivider
      variant="arc"
      from-class="bg-paper"
      to-fill="var(--color-accent)"
    />

    <!-- Bold Royal Cobalt Closing Band -->
    <section class="bg-accent py-16 text-white dark:text-[#0b0f19] sm:py-20">
      <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
        <div
          data-gsap-reveal="left"
          class="space-y-2.5"
        >
          <p class="text-xs font-bold tracking-[0.12em] uppercase text-white/80 dark:text-[#0b0f19]/75">
            {{ locale === 'id' ? 'Langkah Berikutnya' : 'Next Steps' }}
          </p>
          <h2 class="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-4xl">
            {{ locale === 'id' ? 'Ingin melihat hasil karya atau berdiskusi?' : 'Want to explore shipped work or talk?' }}
          </h2>
          <p class="max-w-[52ch] text-sm text-white/85 dark:text-[#0b0f19]/80 sm:text-base">
            {{ profile.availabilityNote }}.
          </p>
        </div>

        <div
          data-gsap-reveal="right"
          class="flex flex-wrap items-center gap-3"
        >
          <NuxtLink
            to="/#projects"
            class="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#1d4ed8] transition-opacity hover:opacity-90"
          >
            <span>{{ copy.hero.exploreCaseStudies }}</span>
            <AppIcon
              name="arrow-right"
              :size="15"
            />
          </NuxtLink>
          <NuxtLink
            to="/#contact"
            class="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/40 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 dark:border-[#0b0f19]/35 dark:text-[#0b0f19] dark:hover:bg-[#0b0f19]/10"
          >
            <span>{{ copy.hero.openContact }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Accessible Gallery Lightbox (with clickable thumbnail strip) -->
    <BaseLightbox
      :photo="activeLightboxPhoto"
      :photos="personal.gallery"
      @close="closeLightbox"
    />
  </article>
</template>

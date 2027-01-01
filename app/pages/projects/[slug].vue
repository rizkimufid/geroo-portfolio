<script setup lang="ts">
const route = useRoute()
const { getProjectBySlug, getAdjacentProjects, resolveStackItems } = usePortfolioData()
const { selectedArchNodeId, selectArchitectureNode } = useArchitectureDiagram()
const { copy, locale } = useLocale()
useGsapMotion()

const slugParam = computed(() =>
  typeof route.params.slug === 'string' ? route.params.slug : '',
)

const project = computed(() => getProjectBySlug(slugParam.value))

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Studi kasus arsitektur tidak ditemukan.',
  })
}

usePortfolioSeo(project)

const resolvedStacks = computed(() =>
  project.value ? resolveStackItems(project.value.stackIds) : [],
)

const adjacent = computed(() =>
  project.value ? getAdjacentProjects(project.value.slug) : null,
)

const currentArchNodeId = computed(() => {
  const nodes = project.value?.architecture ?? []
  const matched = nodes.find(node => node.id === selectedArchNodeId.value)
  return matched?.id ?? nodes[0]?.id ?? null
})
</script>

<template>
  <article
    v-if="project"
    class="pb-20 sm:pb-28"
  >
    <!-- Full-Bleed Creative Case Study Hero -->
    <header class="border-b border-line bg-surface-sunken py-10 sm:py-16">
      <div class="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
        <!-- Breadcrumb bar -->
        <nav
          aria-label="Breadcrumb"
          class="flex flex-wrap items-center justify-between gap-3"
        >
          <NuxtLink
            to="/#projects"
            class="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
          >
            <AppIcon
              name="arrow-left"
              :size="14"
            />
            <span>{{ locale === 'id' ? 'Kembali ke Karya' : 'Back to Works' }}</span>
          </NuxtLink>

          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span class="rounded-full bg-surface px-3 py-1 text-ink-secondary">
              {{ project.category }}
            </span>
            <span class="rounded-full bg-accent-soft px-3 py-1 text-accent-ink tabular-nums">
              {{ project.year }}
            </span>
          </div>
        </nav>

        <!-- Title + Royal Cobalt Metrics Panel -->
        <div class="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div
            data-gsap-hero
            class="space-y-6 lg:col-span-8"
          >
            <div class="text-sm font-semibold text-accent">
              {{ project.role }}
            </div>

            <h1 class="font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-extrabold leading-[1.0] tracking-[-0.04em] text-ink">
              {{ project.title }}
            </h1>

            <p class="max-w-[54ch] text-base leading-[1.7] text-ink-secondary sm:text-xl">
              {{ project.tagline }}
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-200 ease-expo hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>{{ copy.caseStudy.visitLive }}</span>
                <AppIcon
                  name="arrow-up-right"
                  :size="15"
                />
              </a>
              <a
                v-if="project.repoUrl"
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <AppIcon
                  name="github-logo"
                  :size="16"
                />
                <span>{{ copy.caseStudy.sourceCode }}</span>
              </a>
            </div>
          </div>

          <!-- Impact Highlight Card -->
          <dl
            data-gsap-hero-visual
            data-gsap-parallax="-20"
            class="grid grid-cols-1 gap-4 rounded-3xl bg-accent p-6 text-white shadow-[0_20px_50px_rgba(29,78,216,0.22)] sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:gap-5 lg:p-7"
          >
            <div
              v-for="metric in project.metrics"
              :key="metric.label"
              class="border-b border-white/20 pb-4 last:border-b-0 last:pb-0"
            >
              <dt class="text-xs font-semibold text-white/75">
                {{ metric.label }}
              </dt>
              <dd class="mt-1 font-display text-3xl font-extrabold tracking-tight tabular-nums">
                {{ metric.value }}
              </dd>
              <p class="mt-0.5 text-xs text-white/80">
                {{ metric.context }}
              </p>
            </div>
          </dl>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-6xl space-y-16 px-5 pt-12 sm:space-y-20 sm:px-8 sm:pt-16">
      <!-- Media Preview Frame -->
      <div
        v-if="project.media"
        data-reveal
        class="rounded-3xl border border-line bg-surface p-3 shadow-[0_12px_36px_rgba(23,23,23,0.05)] sm:p-4"
      >
        <ProjectMediaPreview
          :media="project.media"
          :title="project.title"
        />
      </div>

      <!-- Challenge & Solution Story Split -->
      <section class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div
          data-gsap-reveal="left"
          class="space-y-4 rounded-3xl border border-line bg-surface-sunken p-7 sm:p-9"
        >
          <span class="inline-flex rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink-secondary">
            {{ locale === 'id' ? 'Tantangan' : 'Challenge' }}
          </span>
          <h2 class="font-display text-2xl font-bold tracking-[-0.025em] text-ink">
            {{ locale === 'id' ? 'Masalah yang dihadapi' : 'What needed solving' }}
          </h2>
          <p class="text-base leading-[1.75] text-ink-secondary">
            {{ project.problem }}
          </p>
        </div>

        <div
          data-gsap-reveal="right"
          class="space-y-4 rounded-3xl border border-accent/25 bg-accent-soft p-7 sm:p-9"
        >
          <span class="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent">
            {{ locale === 'id' ? 'Pendekatan' : 'Solution' }}
          </span>
          <h2 class="font-display text-2xl font-bold tracking-[-0.025em] text-ink">
            {{ locale === 'id' ? 'Arsitektur yang dibangun' : 'How it was built' }}
          </h2>
          <p class="text-base leading-[1.75] text-ink-secondary">
            {{ project.solution }}
          </p>
        </div>
      </section>

      <!-- Interactive Architecture Explorer -->
      <section
        data-reveal
        class="space-y-6"
      >
        <div class="space-y-2">
          <p class="text-sm font-semibold text-accent">
            {{ locale === 'id' ? 'Lapisan Sistem' : 'System Architecture' }}
          </p>
          <h2 class="font-display text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl">
            {{ copy.caseStudy.architectureHeading }}
          </h2>
        </div>

        <div class="rounded-3xl border border-line bg-surface-sunken p-4 sm:p-6">
          <ArchitectureDiagram
            :nodes="project.architecture"
            :active-node-id="currentArchNodeId"
            @select="selectArchitectureNode"
          />
        </div>
      </section>

      <!-- Key Engineering Decisions -->
      <section
        data-reveal
        class="space-y-6"
      >
        <div class="space-y-2">
          <p class="text-sm font-semibold text-accent">
            {{ locale === 'id' ? 'Keputusan Kunci' : 'Key Decisions' }}
          </p>
          <h2 class="font-display text-3xl font-extrabold tracking-[-0.035em] text-ink sm:text-4xl">
            {{ copy.caseStudy.decisionsHeading }}
          </h2>
        </div>

        <div
          data-gsap-stagger
          class="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          <div
            v-for="(decision, idx) in project.keyDecisions"
            :key="decision.title"
            data-gsap-item
            class="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 sm:p-7"
          >
            <span class="inline-flex size-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
              {{ idx + 1 }}
            </span>
            <h3 class="font-heading text-lg font-bold leading-snug text-ink">
              {{ decision.title }}
            </h3>
            <p class="text-sm leading-[1.7] text-ink-secondary">
              {{ decision.rationale }}
            </p>
          </div>
        </div>
      </section>

      <!-- Technology Stack -->
      <section
        data-reveal
        class="space-y-5 rounded-3xl border border-line bg-surface p-7 sm:p-9"
      >
        <h2 class="font-display text-xl font-bold text-ink">
          {{ copy.caseStudy.stackHeading }}
        </h2>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="stack in resolvedStacks"
            :key="stack.id"
            class="inline-flex items-center gap-2 rounded-full border border-line bg-surface-sunken px-3.5 py-1.5 text-sm font-medium text-ink"
          >
            <AppIcon
              :name="stack.icon"
              :size="15"
              class="text-accent"
            />
            <span>{{ stack.name }}</span>
          </span>
        </div>
      </section>

      <!-- Previous / Next Case Study Navigation -->
      <nav
        v-if="adjacent"
        aria-label="Navigasi antar studi kasus"
        class="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2"
      >
        <NuxtLink
          :to="`/projects/${adjacent.prev.slug}`"
          class="group flex flex-col justify-between gap-4 rounded-3xl border border-line bg-surface p-7 transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-line-strong"
        >
          <span class="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
            <AppIcon
              name="arrow-left"
              :size="14"
            />
            <span>{{ copy.caseStudy.prevLabel }}</span>
          </span>
          <span class="font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
            {{ adjacent.prev.title }}
          </span>
        </NuxtLink>

        <NuxtLink
          :to="`/projects/${adjacent.next.slug}`"
          class="group flex flex-col justify-between gap-4 rounded-3xl border border-accent/25 bg-accent-soft p-7 text-left transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-accent sm:text-right"
        >
          <span class="inline-flex items-center gap-2 text-xs font-semibold text-accent sm:justify-end">
            <span>{{ copy.caseStudy.nextLabel }}</span>
            <AppIcon
              name="arrow-right"
              :size="14"
            />
          </span>
          <span class="font-display text-2xl font-bold tracking-tight text-ink">
            {{ adjacent.next.title }}
          </span>
        </NuxtLink>
      </nav>
    </div>
  </article>
</template>

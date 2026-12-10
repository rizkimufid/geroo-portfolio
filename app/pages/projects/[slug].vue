<script setup lang="ts">
const route = useRoute()
const { getProjectBySlug, getAdjacentProjects, resolveStackItems } = usePortfolioData()
const { selectedArchNodeId, selectArchitectureNode } = useArchitectureDiagram()
const { copy } = useLocale()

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
    class="mx-auto max-w-5xl space-y-12 px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8"
  >
    <nav
      aria-label="Breadcrumb"
      class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4"
    >
      <NuxtLink
        to="/#projects"
        class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
      >
        <AppIcon
          name="arrow-left"
          :size="15"
        />
        <span>{{ copy.caseStudy.backToWorkbench }}</span>
      </NuxtLink>

      <div class="font-mono text-xs text-ink-muted">
        {{ copy.caseStudy.caseStudyLabel }} <strong class="text-accent">{{ project.indexLabel }}</strong> · {{ project.year }}
      </div>
    </nav>

    <header class="space-y-5">
      <div class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-secondary">
        <AppIcon
          name="folder-notch"
          :active="true"
          :size="14"
          class="text-accent"
        />
        <span>{{ project.category }} · {{ project.role }}</span>
      </div>

      <h1 class="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
        {{ project.title }}
      </h1>

      <p class="max-w-3xl text-lg leading-relaxed text-ink-secondary sm:text-xl">
        {{ project.tagline }}
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-accent"
        >
          <AppIcon
            name="globe"
            :active="true"
            :size="16"
          />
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
          class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-strong"
        >
          <AppIcon
            name="github-logo"
            :size="16"
          />
          <span>{{ copy.caseStudy.sourceCode }}</span>
        </a>
      </div>
    </header>

    <ProjectMediaPreview
      v-if="project.media"
      :media="project.media"
      :title="project.title"
    />

    <dl class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div
        v-for="metric in project.metrics"
        :key="metric.label"
        class="rounded-2xl border border-line bg-surface p-6"
      >
        <dt class="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          {{ metric.label }}
        </dt>
        <dd class="mt-2 font-mono text-3xl font-semibold text-ink tabular-nums">
          {{ metric.value }}
        </dd>
        <p class="mt-1.5 text-xs text-ink-muted">
          {{ metric.context }}
        </p>
      </div>
    </dl>

    <section class="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div class="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          {{ copy.caseStudy.challengeTitle }}
        </h2>
        <p class="mt-3 text-base leading-relaxed text-ink-secondary">
          {{ project.problem }}
        </p>
      </div>

      <div class="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-status">
          {{ copy.caseStudy.solutionTitle }}
        </h2>
        <p class="mt-3 text-base leading-relaxed text-ink-secondary">
          {{ project.solution }}
        </p>
      </div>
    </section>

    <section class="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div class="space-y-1">
        <div class="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          {{ copy.caseStudy.architectureEyebrow }}
        </div>
        <h2 class="font-serif text-3xl text-ink">
          {{ copy.caseStudy.architectureHeading }}
        </h2>
      </div>

      <ArchitectureDiagram
        :nodes="project.architecture"
        :active-node-id="currentArchNodeId"
        @select="selectArchitectureNode"
      />
    </section>

    <section class="space-y-4">
      <div class="space-y-1">
        <div class="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          {{ copy.caseStudy.decisionsEyebrow }}
        </div>
        <h2 class="font-serif text-3xl text-ink">
          {{ copy.caseStudy.decisionsHeading }}
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div
          v-for="decision in project.keyDecisions"
          :key="decision.title"
          class="rounded-2xl border border-line bg-surface p-6"
        >
          <div class="flex items-center gap-2 text-base font-semibold text-ink">
            <AppIcon
              name="seal-check"
              :active="true"
              :size="18"
              class="text-accent"
            />
            <h3>{{ decision.title }}</h3>
          </div>
          <p class="mt-2.5 text-sm leading-relaxed text-ink-secondary">
            {{ decision.rationale }}
          </p>
        </div>
      </div>
    </section>

    <section class="rounded-2xl border border-line bg-surface-sunken/75 p-6 sm:p-8">
      <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted">
        {{ copy.caseStudy.stackHeading }}
      </h2>
      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="tech in resolvedStacks"
          :key="tech.id"
          class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink"
        >
          <AppIcon
            :name="tech.icon"
            :active="true"
            :size="15"
            class="text-accent"
          />
          <span>{{ tech.name }}</span>
          <span class="text-ink-faint">· {{ tech.layer }}</span>
        </span>
      </div>
    </section>

    <nav
      v-if="adjacent"
      aria-label="Navigasi antar studi kasus"
      class="grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
    >
      <NuxtLink
        :to="`/projects/${adjacent.prev.slug}`"
        class="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
      >
        <div class="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
          <AppIcon
            name="arrow-left"
            :size="14"
          />
          <span>{{ copy.caseStudy.prevLabel }} · {{ adjacent.prev.indexLabel }}</span>
        </div>
        <div class="mt-1.5 font-serif text-2xl text-ink group-hover:text-accent">
          {{ adjacent.prev.title }}
        </div>
      </NuxtLink>

      <NuxtLink
        :to="`/projects/${adjacent.next.slug}`"
        class="group rounded-2xl border border-line bg-surface p-5 text-right transition-colors hover:border-line-strong"
      >
        <div class="inline-flex items-center justify-end gap-1.5 font-mono text-xs text-ink-muted">
          <span>{{ copy.caseStudy.nextLabel }} · {{ adjacent.next.indexLabel }}</span>
          <AppIcon
            name="arrow-right"
            :size="14"
          />
        </div>
        <div class="mt-1.5 font-serif text-2xl text-ink group-hover:text-accent">
          {{ adjacent.next.title }}
        </div>
      </NuxtLink>
    </nav>
  </article>
</template>

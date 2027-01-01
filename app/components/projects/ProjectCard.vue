<script setup lang="ts">
import type { ProjectCaseStudy } from '~~/shared/types/portfolio'

const props = withDefaults(
  defineProps<{
    project: ProjectCaseStudy
    plateIndex?: number
    emphasizeFeatured?: boolean
  }>(),
  {
    plateIndex: 0,
    emphasizeFeatured: false,
  },
)

const { resolveStackItems } = usePortfolioData()
const { copy } = useLocale()
const { handleSpotlightMove } = useSpotlight()

const allResolvedStacks = computed(() => resolveStackItems(props.project.stackIds))
const visibleStacks = computed(() => allResolvedStacks.value.slice(0, 4))
const extraStackCount = computed(() => Math.max(0, allResolvedStacks.value.length - 4))

const archTechSummary = computed(() => {
  const uniqueTech = Array.from(
    new Set(props.project.architecture.flatMap(node => node.tech)),
  )
  return uniqueTech.slice(0, 4).join(' / ')
})

const previewMode = ref<'media' | 'architecture'>(
  props.project.media ? 'media' : 'architecture',
)
const localArchNodeId = ref<string | null>(
  props.project.architecture[0]?.id ?? null,
)

watch(
  () => props.project.slug,
  () => {
    previewMode.value = props.project.media ? 'media' : 'architecture'
    localArchNodeId.value = props.project.architecture[0]?.id ?? null
  },
)
</script>

<template>
  <!-- Featured Plate (01) -->
  <article
    v-if="props.emphasizeFeatured"
    class="spotlight-card rounded-2xl border border-line bg-surface p-6 transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-line-strong sm:p-8"
    @pointermove="handleSpotlightMove"
  >
    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <!-- Left Metadata & Outcomes Column -->
      <div class="flex flex-col justify-between space-y-5 lg:col-span-5">
        <div class="flex items-center justify-between gap-4 border-b border-line pb-3 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
          <div class="flex items-center gap-3">
            <span class="font-display text-lg font-semibold text-accent tabular-nums">
              {{ props.project.indexLabel }}
            </span>
            <span>{{ props.project.category }}</span>
          </div>
          <span class="tabular-nums">{{ props.project.year }}</span>
        </div>

        <div class="space-y-3">
          <h3 class="font-heading text-2xl font-semibold leading-[1.16] tracking-[-0.02em] text-ink sm:text-3xl">
            <NuxtLink
              :to="`/projects/${props.project.slug}`"
              class="transition-colors hover:text-accent focus-visible:outline-offset-4"
            >
              {{ props.project.title }}
            </NuxtLink>
          </h3>

          <p class="text-sm leading-[1.65] text-ink-secondary sm:text-base">
            {{ props.project.tagline }}
          </p>
        </div>

        <!-- 3-Column Metrics Strip -->
        <dl class="grid grid-cols-3 gap-3 rounded-xl border border-line bg-surface-sunken p-4">
          <div
            v-for="metric in props.project.metrics.slice(0, 3)"
            :key="metric.label"
            class="min-w-0 space-y-1"
          >
            <dt class="truncate font-mono text-xs text-ink-muted">
              {{ metric.label }}
            </dt>
            <dd class="font-heading text-base font-semibold text-ink tabular-nums sm:text-lg">
              {{ metric.value }}
            </dd>
          </div>
        </dl>

        <!-- Stack Chips (Max 4 + overflow) -->
        <div class="flex flex-wrap items-center gap-1.5">
          <span
            v-for="stack in visibleStacks"
            :key="stack.id"
            class="rounded-md border border-line bg-surface-sunken px-2.5 py-1 font-mono text-xs text-ink-secondary"
          >
            {{ stack.name }}
          </span>
          <span
            v-if="extraStackCount > 0"
            class="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-xs text-ink-muted tabular-nums"
          >
            +{{ extraStackCount }}
          </span>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
          <NuxtLink
            :to="`/projects/${props.project.slug}`"
            class="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-4 py-2 font-semibold text-paper transition-opacity hover:opacity-90"
          >
            <span>{{ copy.projects.readCaseStudy }}</span>
            <AppIcon
              name="arrow-up-right"
              :size="15"
            />
          </NuxtLink>

          <a
            v-if="props.project.liveUrl"
            :href="props.project.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-line-strong px-3.5 py-2 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span>{{ copy.projects.live }}</span>
            <AppIcon
              name="arrow-up-right"
              :size="13"
            />
          </a>

          <a
            v-if="props.project.repoUrl"
            :href="props.project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-line px-3.5 py-2 text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <AppIcon
              name="github-logo"
              :size="14"
            />
            <span>{{ copy.projects.repo }}</span>
          </a>
        </div>
      </div>

      <!-- Right Interactive Visual / Architecture Plate (Never wrapped in NuxtLink) -->
      <div class="space-y-3 lg:col-span-7">
        <div
          v-if="props.project.media"
          class="flex flex-wrap items-center justify-between gap-3"
        >
          <div
            role="group"
            :aria-label="copy.projects.systemArchitecture"
            class="inline-flex rounded-lg border border-line bg-surface-sunken p-1"
          >
            <button
              type="button"
              :aria-pressed="previewMode === 'media'"
              class="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md px-3 font-mono text-xs transition-colors"
              :class="
                previewMode === 'media'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              "
              @click="previewMode = 'media'"
            >
              <AppIcon
                name="film-strip"
                :active="previewMode === 'media'"
                :size="14"
                :class="previewMode === 'media' ? 'text-accent' : ''"
              />
              <span>{{ copy.projects.viewMedia }}</span>
            </button>

            <button
              type="button"
              :aria-pressed="previewMode === 'architecture'"
              class="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md px-3 font-mono text-xs transition-colors"
              :class="
                previewMode === 'architecture'
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              "
              @click="previewMode = 'architecture'"
            >
              <AppIcon
                name="stack"
                :active="previewMode === 'architecture'"
                :size="14"
                :class="previewMode === 'architecture' ? 'text-accent' : ''"
              />
              <span>{{ copy.projects.viewArchitecture }}</span>
            </button>
          </div>

          <span class="font-mono text-xs text-ink-muted">
            {{ props.project.architecture.length }} {{ copy.projects.layersCount }}
          </span>
        </div>

        <ProjectMediaPreview
          v-if="props.project.media && previewMode === 'media'"
          :media="props.project.media"
          :title="props.project.title"
          compact
        />

        <div
          v-else
          class="rounded-xl border border-line bg-surface-sunken p-4"
        >
          <ArchitectureDiagram
            :nodes="props.project.architecture"
            :active-node-id="localArchNodeId"
            @select="localArchNodeId = $event"
          />
        </div>
      </div>
    </div>
  </article>

  <!-- Secondary Uniform Bento Card (02–04) -->
  <article
    v-else
    class="spotlight-card flex h-full flex-col justify-between gap-5 rounded-2xl border border-line bg-surface p-6 transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-line-strong"
    @pointermove="handleSpotlightMove"
  >
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-3 border-b border-line pb-3 font-mono text-xs text-ink-muted">
        <div class="flex min-w-0 items-center gap-2.5">
          <span class="font-semibold text-accent tabular-nums">
            {{ props.project.indexLabel }}
          </span>
          <span class="truncate">{{ props.project.category }}</span>
        </div>
        <span class="shrink-0 tabular-nums">{{ props.project.year }}</span>
      </div>

      <!-- Optional Media Preview (only wrap in NuxtLink if non-interactive image/gif) -->
      <template v-if="props.project.media">
        <NuxtLink
          v-if="props.project.media.type !== 'video'"
          :to="`/projects/${props.project.slug}`"
          class="block overflow-hidden rounded-xl"
        >
          <ProjectMediaPreview
            :media="props.project.media"
            :title="props.project.title"
            compact
          />
        </NuxtLink>
        <ProjectMediaPreview
          v-else
          :media="props.project.media"
          :title="props.project.title"
          compact
        />
      </template>

      <!-- Concise 1-Line Architecture Summary Strip -->
      <div class="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface-sunken px-3 py-2 font-mono text-xs">
        <span class="shrink-0 text-ink-muted">
          {{ props.project.architecture.length }} {{ copy.projects.layersCount }}
        </span>
        <span class="truncate text-ink-secondary">
          {{ archTechSummary }}
        </span>
      </div>

      <div class="space-y-2">
        <h3 class="font-heading text-xl font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
          <NuxtLink
            :to="`/projects/${props.project.slug}`"
            class="transition-colors hover:text-accent focus-visible:outline-offset-4"
          >
            {{ props.project.title }}
          </NuxtLink>
        </h3>

        <p class="line-clamp-2 text-sm leading-[1.6] text-ink-secondary">
          {{ props.project.tagline }}
        </p>
      </div>
    </div>

    <div class="space-y-4">
      <!-- 3-Metric Strip -->
      <dl class="grid grid-cols-3 gap-2 rounded-xl border border-line bg-surface-sunken p-3">
        <div
          v-for="metric in props.project.metrics.slice(0, 3)"
          :key="metric.label"
          class="min-w-0 space-y-0.5"
        >
          <dt class="truncate font-mono text-xs text-ink-muted">
            {{ metric.label }}
          </dt>
          <dd class="truncate font-heading text-sm font-semibold text-ink tabular-nums sm:text-base">
            {{ metric.value }}
          </dd>
        </div>
      </dl>

      <!-- Max 4 Stack Chips + Overflow -->
      <div class="flex flex-wrap items-center gap-1.5">
        <span
          v-for="stack in visibleStacks"
          :key="stack.id"
          class="rounded-md border border-line bg-surface-sunken px-2.5 py-1 font-mono text-xs text-ink-secondary"
        >
          {{ stack.name }}
        </span>
        <span
          v-if="extraStackCount > 0"
          class="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-xs text-ink-muted tabular-nums"
        >
          +{{ extraStackCount }}
        </span>
      </div>

      <!-- Footer Link -->
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 font-mono text-xs">
        <NuxtLink
          :to="`/projects/${props.project.slug}`"
          class="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-accent transition-opacity hover:opacity-80"
        >
          <span>{{ copy.projects.readCaseStudy }}</span>
          <AppIcon
            name="arrow-up-right"
            :size="14"
          />
        </NuxtLink>

        <div class="flex items-center gap-3 text-ink-muted">
          <a
            v-if="props.project.liveUrl"
            :href="props.project.liveUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:text-ink"
          >
            <span>{{ copy.projects.live }}</span>
            <AppIcon
              name="arrow-up-right"
              :size="12"
            />
          </a>
          <a
            v-if="props.project.repoUrl"
            :href="props.project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[36px] items-center gap-1 transition-colors hover:text-ink"
          >
            <span>{{ copy.projects.repo }}</span>
            <AppIcon
              name="arrow-up-right"
              :size="12"
            />
          </a>
        </div>
      </div>
    </div>
  </article>
</template>

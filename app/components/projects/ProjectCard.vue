<script setup lang="ts">
import type { ProjectCaseStudy } from '~~/shared/types/portfolio'

const props = withDefaults(
  defineProps<{
    project: ProjectCaseStudy
    emphasizeFeatured?: boolean
  }>(),
  {
    emphasizeFeatured: false,
  },
)

const { resolveStackItems } = usePortfolioData()
const { inspectedSlug, openInspector } = useProjectInspector()

const isInspected = computed(() => inspectedSlug.value === props.project.slug)
const resolvedStacks = computed(() => resolveStackItems(props.project.stackIds).slice(0, 5))
</script>

<template>
  <article
    class="group flex flex-col justify-between rounded-2xl border bg-surface p-6 transition-colors duration-200 sm:p-7"
    :class="[
      isInspected
        ? 'border-accent ring-1 ring-accent/25'
        : 'border-line hover:border-line-strong',
      props.emphasizeFeatured ? 'lg:col-span-12 lg:p-8' : 'lg:col-span-4',
    ]"
  >
    <div :class="props.emphasizeFeatured ? 'grid items-center gap-7 lg:grid-cols-12' : 'space-y-4'">
      <ProjectMediaPreview
        v-if="!props.emphasizeFeatured && props.project.media"
        :media="props.project.media"
        :title="props.project.title"
        compact
      />

      <div :class="props.emphasizeFeatured ? 'space-y-4 lg:col-span-7' : 'space-y-3'">
        <div class="flex items-center justify-between gap-3 font-mono text-xs text-ink-muted">
          <div class="inline-flex items-center gap-2">
            <span class="font-semibold text-accent">{{ props.project.indexLabel }}</span>
            <span>·</span>
            <span>{{ props.project.category }}</span>
          </div>
          <span class="text-ink-faint tabular-nums">{{ props.project.year }}</span>
        </div>

        <div class="space-y-2">
          <h3
            class="font-serif tracking-tight text-ink transition-colors group-hover:text-accent"
            :class="props.emphasizeFeatured ? 'text-3xl sm:text-4xl' : 'text-2xl'"
          >
            {{ props.project.title }}
          </h3>
          <p class="max-w-[56ch] text-sm leading-[1.6] text-ink-secondary">
            {{ props.project.tagline }}
          </p>
        </div>

        <div class="flex flex-wrap gap-1.5 pt-0.5">
          <span
            v-for="tech in resolvedStacks"
            :key="tech.id"
            class="inline-flex items-center gap-1 rounded-md border border-line bg-surface-sunken px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
          >
            <AppIcon
              :name="tech.icon"
              :size="12"
              class="text-ink-faint"
            />
            <span>{{ tech.name }}</span>
          </span>
        </div>
      </div>

      <div
        v-if="props.emphasizeFeatured"
        class="lg:col-span-5"
      >
        <ProjectMediaPreview
          v-if="props.project.media"
          :media="props.project.media"
          :title="props.project.title"
          compact
        />
        <div
          v-else
          class="rounded-xl border border-line bg-surface-sunken/70 p-4"
        >
          <div class="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
            Lapisan Sistem Utama
          </div>
          <ol class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <li
              v-for="node in props.project.architecture"
              :key="node.id"
              class="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2"
            >
              <div class="flex min-w-0 items-center gap-2">
                <AppIcon
                  :name="node.icon"
                  :active="isInspected"
                  :size="15"
                  class="text-accent"
                />
                <span class="truncate text-xs font-semibold text-ink">
                  {{ node.title }}
                </span>
              </div>
              <span class="shrink-0 font-mono text-[10px] text-status tabular-nums">
                {{ node.latencyOrSla }}
              </span>
            </li>
          </ol>
        </div>
      </div>
    </div>

    <div class="mt-6 space-y-4 border-t border-line pt-4">
      <dl class="grid grid-cols-3 gap-3">
        <div
          v-for="metric in props.project.metrics"
          :key="metric.label"
          class="space-y-0.5"
        >
          <dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            {{ metric.label }}
          </dt>
          <dd class="font-mono text-sm font-semibold text-ink tabular-nums sm:text-base">
            {{ metric.value }}
          </dd>
        </div>
      </dl>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          class="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm"
          :class="
            isInspected
              ? 'border-accent bg-accent text-surface'
              : 'border-ink bg-ink text-surface hover:border-accent hover:bg-accent'
          "
          @click="openInspector(props.project.slug)"
        >
          <AppIcon
            name="folder-notch"
            :active="isInspected"
            :size="15"
          />
          <span>{{ isInspected ? 'Sedang Dibuka' : 'Bedah Detail' }}</span>
        </button>

        <NuxtLink
          :to="`/projects/${props.project.slug}`"
          class="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-sunken hover:text-accent sm:text-sm"
        >
          <span>Baca Penuh</span>
          <AppIcon
            name="arrow-up-right"
            :size="14"
          />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

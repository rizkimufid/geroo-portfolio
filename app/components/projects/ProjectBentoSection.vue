<script setup lang="ts">
import { resolveProjectCardLayout } from '~/composables/portfolio/useProjectFilter'

const {
  tabs,
  activeCategory,
  filteredProjects,
  hasCategoryFilter,
  setCategory,
  resetCategory,
} = useProjectFilter()
const { copy } = useLocale()
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-heading"
    class="scroll-mt-24 space-y-6"
  >
    <div class="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-end">
      <div class="space-y-1.5">
        <div class="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {{ copy.projects.eyebrow }}
        </div>
        <h2
          id="projects-heading"
          class="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          {{ copy.projects.heading }}
        </h2>
      </div>

      <div
        role="group"
        aria-label="Filter kategori studi kasus"
        class="flex flex-wrap items-center gap-1.5"
      >
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          :aria-pressed="activeCategory === tab.id"
          class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:min-h-[38px] sm:text-sm"
          :class="
            activeCategory === tab.id
              ? 'border-ink bg-ink text-surface'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          "
          @click="setCategory(tab.id)"
        >
          <AppIcon
            :name="tab.icon"
            :active="activeCategory === tab.id"
            :size="15"
            :class="activeCategory === tab.id ? 'text-accent-soft' : 'text-ink-faint'"
          />
          <span>{{ tab.id === 'all' ? copy.projects.allTab : tab.id === 'frontend' ? copy.projects.frontendTab : copy.projects.fullstackTab }}</span>
        </button>
      </div>
    </div>

    <div
      v-if="filteredProjects.length > 0"
      class="grid grid-cols-1 gap-5 lg:grid-cols-12"
    >
      <ProjectCard
        v-for="(project, index) in filteredProjects"
        :key="project.slug"
        :project="project"
        :emphasize-featured="resolveProjectCardLayout(index, filteredProjects.length, hasCategoryFilter, filteredProjects).emphasizeFeatured"
        :col-span-class="resolveProjectCardLayout(index, filteredProjects.length, hasCategoryFilter, filteredProjects).colSpanClass"
      />
    </div>

    <div
      v-else
      class="rounded-2xl border border-line bg-surface p-10 text-center"
    >
      <p class="font-serif text-2xl text-ink">
        {{ copy.projects.emptyState }}
      </p>
      <button
        type="button"
        class="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-surface hover:bg-accent"
        @click="resetCategory"
      >
        <span>{{ copy.projects.showAll }}</span>
      </button>
    </div>
  </section>
</template>

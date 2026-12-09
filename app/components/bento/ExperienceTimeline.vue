<script setup lang="ts">
import { EDUCATION_AND_LEADERSHIP } from '~~/shared/data/portfolio'

const { experiences, resolveStackItems } = usePortfolioData()
const {
  selectedExperience,
  selectedExperienceId,
  selectExperience,
  splitAchievementLead,
} = useExperienceSelector()
</script>

<template>
  <section
    id="experience"
    aria-labelledby="experience-heading"
    class="scroll-mt-24 space-y-6"
  >
    <div class="flex flex-col justify-between gap-2 border-b border-line pb-5 sm:flex-row sm:items-end">
      <div class="space-y-1.5">
        <div class="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          03 / Riwayat Engineering
        </div>
        <h2
          id="experience-heading"
          class="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          Pengalaman kerja &amp; rekam jejak.
        </h2>
      </div>
      <span class="font-mono text-xs text-ink-muted">
        Pilih perusahaan untuk melihat detail peran
      </span>
    </div>

    <div class="grid grid-cols-1 gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-7 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Daftar pengalaman kerja"
        class="flex flex-row gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        <button
          v-for="exp in experiences"
          :key="exp.id"
          type="button"
          role="tab"
          :aria-selected="selectedExperienceId === exp.id"
          class="flex min-w-[210px] shrink-0 cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors lg:min-w-0 lg:w-full"
          :class="
            selectedExperienceId === exp.id
              ? 'border-accent bg-accent-soft/75 text-ink'
              : 'border-line bg-paper text-ink-secondary hover:border-line-strong hover:bg-surface-hover'
          "
          @click="selectExperience(exp.id)"
        >
          <div class="min-w-0 space-y-0.5">
            <div class="truncate text-sm font-semibold text-ink">
              {{ exp.company }}
            </div>
            <div class="truncate text-xs text-ink-muted">
              {{ exp.role }}
            </div>
            <div class="font-mono text-[10px] text-accent tabular-nums">
              {{ exp.period }}
            </div>
          </div>

          <AppIcon
            name="briefcase"
            :active="selectedExperienceId === exp.id"
            :size="16"
            class="mt-0.5 shrink-0"
            :class="selectedExperienceId === exp.id ? 'text-accent' : 'text-ink-faint'"
          />
        </button>
      </div>

      <div
        v-if="selectedExperience"
        role="tabpanel"
        class="flex flex-col justify-between rounded-xl border border-line bg-surface-sunken/60 p-5 sm:p-6 lg:col-span-8"
      >
        <div class="space-y-4">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-line/80 pb-3.5">
            <div>
              <h3 class="font-serif text-2xl text-ink sm:text-3xl">
                {{ selectedExperience.role }}
              </h3>
              <div class="mt-0.5 text-sm font-medium text-ink-secondary">
                {{ selectedExperience.company }}
                <span class="text-ink-faint">·</span>
                <span class="text-ink-muted">{{ selectedExperience.location }}</span>
              </div>
            </div>

            <span class="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary tabular-nums">
              {{ selectedExperience.period }}
            </span>
          </div>

          <p class="max-w-[58ch] text-sm leading-[1.65] text-ink-secondary">
            {{ selectedExperience.summary }}
          </p>

          <ul class="space-y-2.5">
            <li
              v-for="point in selectedExperience.achievements"
              :key="point"
              class="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-secondary"
            >
              <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              <span class="max-w-[58ch]">
                <template v-if="splitAchievementLead(point).lead">
                  <strong class="font-semibold text-ink">{{ splitAchievementLead(point).lead }}:</strong>
                  {{ splitAchievementLead(point).body }}
                </template>
                <template v-else>
                  {{ splitAchievementLead(point).body }}
                </template>
              </span>
            </li>
          </ul>
        </div>

        <div class="mt-5 flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
          <span
            v-for="tech in resolveStackItems(selectedExperience.stackIds)"
            :key="tech.id"
            class="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
          >
            <AppIcon
              :name="tech.icon"
              :active="true"
              :size="12"
              class="text-accent"
            />
            <span>{{ tech.name }}</span>
          </span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div
        v-for="edu in EDUCATION_AND_LEADERSHIP"
        :key="edu.degree"
        class="rounded-xl border border-line bg-surface px-4 py-3.5"
      >
        <div class="flex items-center justify-between gap-2 font-mono text-[10px] text-accent tabular-nums">
          <span class="inline-flex items-center gap-1.5 uppercase tracking-wider">
            <AppIcon
              name="graduation-cap"
              :active="true"
              :size="13"
            />
            <span>{{ edu.period }}</span>
          </span>
        </div>
        <div class="mt-1.5 text-sm font-semibold text-ink">
          {{ edu.degree }}
        </div>
        <div class="text-xs text-ink-muted">
          {{ edu.institution }}
        </div>
      </div>
    </div>
  </section>
</template>

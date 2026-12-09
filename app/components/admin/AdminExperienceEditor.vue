<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  draft: EditablePortfolioDraft
}>()

const emit = defineEmits<{
  addExperience: []
  removeExperience: [index: number]
  addAchievement: [expIndex: number]
  removeAchievement: [expIndex: number, achIndex: number]
}>()
</script>

<template>
  <div class="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
      <div>
        <h2 class="font-serif text-2xl text-ink">
          Riwayat Pengalaman ({{ props.draft.experiences.length }})
        </h2>
        <p class="mt-1 text-xs text-ink-muted sm:text-sm">
          Tambahkan peran kerja, perusahaan, periode, dan poin pencapaian utama Anda.
        </p>
      </div>

      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-surface hover:bg-accent"
        @click="emit('addExperience')"
      >
        <AppIcon
          name="plus"
          :size="14"
        />
        <span>Tambah Pengalaman</span>
      </button>
    </div>

    <div class="space-y-5">
      <div
        v-for="(exp, expIdx) in props.draft.experiences"
        :key="exp.id"
        class="space-y-4 rounded-xl border border-line bg-paper p-5"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Entri #{{ expIdx + 1 }}
          </span>
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs text-ink-muted hover:text-accent"
            @click="emit('removeExperience', expIdx)"
          >
            <AppIcon
              name="trash"
              :size="13"
            />
            <span>Hapus</span>
          </button>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            v-model="exp.role"
            type="text"
            placeholder="Role"
            class="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink"
          >
          <input
            v-model="exp.company"
            type="text"
            placeholder="Perusahaan / Studio"
            class="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
          >
          <input
            v-model="exp.period"
            type="text"
            placeholder="2024 — Sekarang"
            class="rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-ink"
          >
          <input
            v-model="exp.location"
            type="text"
            placeholder="Lokasi"
            class="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
          >
        </div>

        <textarea
          v-model="exp.summary"
          rows="2"
          placeholder="Ringkasan peran..."
          class="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink-secondary"
        />

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Poin Pencapaian
            </span>
            <button
              type="button"
              class="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-surface px-2 py-1 text-xs text-ink"
              @click="emit('addAchievement', expIdx)"
            >
              <AppIcon
                name="plus"
                :size="12"
              />
              <span>Tambah Poin</span>
            </button>
          </div>

          <div
            v-for="(_, achIdx) in exp.achievements"
            :key="achIdx"
            class="flex items-center gap-2"
          >
            <input
              v-model="exp.achievements[achIdx]"
              type="text"
              placeholder="Tuliskan dampak atau hasil nyata..."
              class="w-full rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink"
            >
            <button
              type="button"
              aria-label="Hapus poin pencapaian"
              class="inline-flex cursor-pointer items-center justify-center rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-accent"
              @click="emit('removeAchievement', expIdx, achIdx)"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'
import { APP_ICON_NAMES } from '~~/shared/types/icons'

const props = defineProps<{
  draft: EditablePortfolioDraft
}>()

const emit = defineEmits<{
  addPrinciple: []
  removePrinciple: [index: number]
  addEducation: []
  removeEducation: [index: number]
}>()
</script>

<template>
  <div class="space-y-6">
    <section class="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 class="font-serif text-2xl text-ink">
            Prinsip Kerja &amp; Standar Engineering
          </h2>
          <p class="mt-1 text-xs text-ink-muted sm:text-sm">
            Ditampilkan pada bagian Cara Kerja &amp; Standar Kode di halaman utama.
          </p>
        </div>

        <button
          type="button"
          class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-accent sm:min-h-0"
          @click="emit('addPrinciple')"
        >
          <AppIcon
            name="plus"
            :size="15"
          />
          <span>Tambah Prinsip</span>
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div
          v-for="(item, idx) in props.draft.principles"
          :key="`${item.index}-${idx}`"
          class="space-y-3 rounded-xl border border-line bg-paper p-4"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-serif text-lg italic text-accent">
              {{ item.index }}.
            </span>

            <div class="flex items-center gap-2">
              <select
                v-model="item.icon"
                aria-label="Ikon prinsip"
                class="rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-ink"
              >
                <option
                  v-for="iconName in APP_ICON_NAMES"
                  :key="iconName"
                  :value="iconName"
                >
                  {{ iconName }}
                </option>
              </select>

              <button
                v-if="props.draft.principles.length > 1"
                type="button"
                aria-label="Hapus prinsip"
                class="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-accent"
                @click="emit('removePrinciple', idx)"
              >
                <AppIcon
                  name="trash"
                  :size="14"
                />
              </button>
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Judul Prinsip
            </label>
            <input
              v-model="item.title"
              type="text"
              class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold text-ink focus:border-ink focus:outline-none"
            >
          </div>

          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Deskripsi Singkat
            </label>
            <textarea
              v-model="item.description"
              rows="2"
              class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-ink focus:border-ink focus:outline-none"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 class="font-serif text-2xl text-ink">
            Pendidikan, Organisasi &amp; Kepemimpinan
          </h2>
          <p class="mt-1 text-xs text-ink-muted sm:text-sm">
            Tampil di bagian bawah Riwayat Engineering pada halaman utama.
          </p>
        </div>

        <button
          type="button"
          class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-accent sm:min-h-0"
          @click="emit('addEducation')"
        >
          <AppIcon
            name="plus"
            :size="15"
          />
          <span>Tambah Entri</span>
        </button>
      </div>

      <div class="space-y-3">
        <div
          v-for="(edu, idx) in props.draft.education"
          :key="idx"
          class="space-y-3 rounded-xl border border-line bg-paper p-4"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-xs font-semibold text-accent">
              #{{ idx + 1 }} · {{ edu.period || 'Periode' }}
            </span>

            <button
              v-if="props.draft.education.length > 1"
              type="button"
              class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-ink hover:bg-accent hover:text-surface"
              @click="emit('removeEducation', idx)"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
              <span>Hapus</span>
            </button>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Gelar / Peran
              </label>
              <input
                v-model="edu.degree"
                type="text"
                class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              >
            </div>
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Institusi / Organisasi
              </label>
              <input
                v-model="edu.institution"
                type="text"
                class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              >
            </div>
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Periode
              </label>
              <input
                v-model="edu.period"
                type="text"
                class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono text-sm text-ink focus:border-ink focus:outline-none"
              >
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Detail Singkat
            </label>
            <input
              v-model="edu.detail"
              type="text"
              class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink focus:border-ink focus:outline-none"
            >
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  draft: EditablePortfolioDraft
}>()

const emit = defineEmits<{
  addStack: []
  removeStack: [index: number]
  openIconPicker: [index: number]
  autoSuggestIcon: [index: number]
}>()
</script>

<template>
  <div class="space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-8">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
      <div>
        <h2 class="font-serif text-2xl text-ink">
          Matriks Tech Stack ({{ props.draft.stackItems.length }})
        </h2>
        <p class="mt-1 text-xs text-ink-muted sm:text-sm">
          Klik tombol ikon untuk memilih ikon Phosphor sendiri, atau gunakan tombol <strong>Auto</strong> agar ikon dipilih otomatis dari nama &amp; layer.
        </p>
      </div>

      <button
        type="button"
        class="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-surface hover:bg-accent sm:min-h-0"
        @click="emit('addStack')"
      >
        <AppIcon
          name="plus"
          :size="14"
        />
        <span>Tambah Teknologi</span>
      </button>
    </div>

    <div class="grid grid-cols-1 gap-3.5 md:grid-cols-2">
      <div
        v-for="(item, idx) in props.draft.stackItems"
        :key="`${item.id}-${idx}`"
        class="space-y-3 rounded-xl border border-line bg-paper p-4"
      >
        <div class="flex items-center gap-2">
          <button
            type="button"
            :title="`Ubah ikon (${item.icon})`"
            :aria-label="`Ubah ikon untuk ${item.name}`"
            class="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-accent transition-colors hover:border-accent hover:bg-accent-soft"
            @click="emit('openIconPicker', idx)"
          >
            <AppIcon
              :name="item.icon"
              :active="true"
              :size="18"
            />
          </button>

          <input
            v-model="item.name"
            type="text"
            placeholder="Nama Teknologi"
            class="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold text-ink focus:border-ink focus:outline-none"
          >

          <select
            v-model="item.layer"
            aria-label="Lapisan teknologi"
            class="rounded-lg border border-line bg-surface px-2.5 py-2 font-mono text-xs text-ink"
          >
            <option value="frontend">
              frontend
            </option>
            <option value="backend">
              backend
            </option>
            <option value="infra">
              infra
            </option>
          </select>

          <button
            type="button"
            aria-label="Hapus teknologi"
            class="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-accent"
            @click="emit('removeStack', idx)"
          >
            <AppIcon
              name="trash"
              :size="15"
            />
          </button>
        </div>

        <div class="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
          <span class="font-mono">Ikon: <strong class="text-ink">{{ item.icon }}</strong></span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="cursor-pointer font-mono text-[11px] font-medium text-accent hover:underline"
              @click="emit('autoSuggestIcon', idx)"
            >
              Auto-deteksi
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              class="cursor-pointer font-mono text-[11px] font-medium text-ink-secondary hover:text-ink"
              @click="emit('openIconPicker', idx)"
            >
              Pilih Ikon
            </button>
          </div>
        </div>

        <textarea
          v-model="item.role"
          rows="2"
          placeholder="Peran utama teknologi ini..."
          class="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-ink-secondary focus:border-ink focus:outline-none"
        />
      </div>
    </div>
  </div>
</template>

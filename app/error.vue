<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

function handleReturnHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="paper-drafting-grid flex min-h-dvh items-center justify-center bg-paper px-4 py-16 text-ink">
    <div class="w-full max-w-lg rounded-2xl border border-line bg-surface p-8 text-center sm:p-10">
      <div class="inline-flex items-center gap-2 rounded-full border border-line bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent-ink">
        <AppIcon
          name="warning-circle"
          :active="true"
          :size="15"
        />
        <span>HTTP {{ props.error.statusCode || 500 }}</span>
      </div>

      <h1 class="mt-5 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        {{ props.error.statusCode === 404 ? 'Halaman tidak ditemukan di arsip.' : 'Terjadi gangguan pada sistem.' }}
      </h1>

      <p class="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
        {{ props.error.statusMessage || 'Tautan yang Anda tuju mungkin telah berpindah atau tidak tersedia.' }}
      </p>

      <div class="mt-7 flex justify-center">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-accent"
          @click="handleReturnHome"
        >
          <AppIcon
            name="house"
            :active="true"
            :size="16"
          />
          <span>Kembali ke Workbench Utama</span>
        </button>
      </div>
    </div>
  </div>
</template>

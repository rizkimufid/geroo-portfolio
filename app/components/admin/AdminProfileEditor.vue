<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  cvUploading: boolean
  cvUploadError: string
  cvUploadSuccess: string
}>()

const emit = defineEmits<{
  uploadCv: [file: File]
  clearCv: []
}>()

const draft = defineModel<EditablePortfolioDraft>('draft', { required: true })
const cvInputRef = ref<HTMLInputElement | null>(null)

function triggerCvPick() {
  cvInputRef.value?.click()
}

function onCvChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    emit('uploadCv', file)
  }
  input.value = ''
}
</script>

<template>
  <div class="space-y-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
    <div class="border-b border-line pb-4">
      <h2 class="font-serif text-2xl text-ink">
        Profil &amp; Positioning Utama
      </h2>
      <p class="mt-1 text-xs text-ink-muted sm:text-sm">
        Tampil di bagian Hero, Top Navigation Bar, Terminal <code class="font-mono">whoami</code>, dan Footer.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Nama Tampilan
        </label>
        <input
          v-model="draft.profile.name"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Role / Positioning
        </label>
        <input
          v-model="draft.profile.role"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Email Utama
        </label>
        <input
          v-model="draft.profile.email"
          type="email"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Lokasi
        </label>
        <input
          v-model="draft.profile.location"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Headline Awal
        </label>
        <input
          v-model="draft.profile.headlineLead"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-accent">
          Headline Aksen (Italic)
        </label>
        <input
          v-model="draft.profile.headlineItalic"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Headline Penutup
        </label>
        <input
          v-model="draft.profile.headlineTail"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>
    </div>

    <div>
      <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
        Ringkasan Bio
      </label>
      <textarea
        v-model="draft.profile.summary"
        rows="3"
        class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm leading-relaxed text-ink focus:border-ink focus:outline-none"
      />
    </div>

    <div>
      <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
        Fokus Saat Ini
      </label>
      <input
        v-model="draft.profile.currentFocus"
        type="text"
        class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
      >
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface-sunken/70 p-4">
      <label class="inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-ink">
        <input
          v-model="draft.profile.availableForWork"
          type="checkbox"
          class="size-4 accent-accent"
        >
        <span>Tampilkan badge "Available" di Header &amp; Kontak</span>
      </label>

      <input
        v-model="draft.profile.availabilityNote"
        type="text"
        placeholder="Catatan ketersediaan..."
        class="w-full max-w-md rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-ink focus:border-ink focus:outline-none"
      >
    </div>

    <div class="space-y-3 rounded-xl border border-line bg-surface-sunken/70 p-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-xs font-semibold uppercase tracking-wider text-ink">
            CV / Resume (PDF)
          </div>
          <p class="text-[11px] text-ink-muted">
            Jika diisi, tombol Unduh CV otomatis muncul di Hero dan bagian Kontak.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <input
            ref="cvInputRef"
            type="file"
            accept="application/pdf"
            class="hidden"
            @change="onCvChange"
          >
          <button
            type="button"
            :disabled="props.cvUploading"
            class="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-accent disabled:opacity-60"
            @click="triggerCvPick"
          >
            <AppIcon
              name="upload-simple"
              :active="props.cvUploading"
              :size="14"
            />
            <span>{{ props.cvUploading ? 'Mengunggah PDF...' : 'Unggah CV PDF' }}</span>
          </button>

          <button
            v-if="draft.profile.cvUrl"
            type="button"
            class="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-ink hover:bg-accent hover:text-surface"
            @click="emit('clearCv')"
          >
            <AppIcon
              name="trash"
              :size="13"
            />
            <span>Hapus CV</span>
          </button>
        </div>
      </div>

      <p
        v-if="props.cvUploadError"
        role="alert"
        class="rounded-lg border border-accent/40 bg-accent-soft px-3 py-2 text-xs font-medium text-accent-ink"
      >
        {{ props.cvUploadError }}
      </p>
      <p
        v-else-if="props.cvUploadSuccess"
        role="status"
        class="rounded-lg border border-status/40 bg-status-soft px-3 py-2 text-xs font-medium text-status"
      >
        {{ props.cvUploadSuccess }}
      </p>

      <input
        v-model="draft.profile.cvUrl"
        type="text"
        placeholder="/media/cv-rizki-mufid.pdf atau https://..."
        class="w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-ink focus:border-ink focus:outline-none"
      >
    </div>
  </div>
</template>

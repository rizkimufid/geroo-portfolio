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
  <div class="space-y-5">
    <BaseCard class="space-y-4">
      <h2 class="border-b border-line pb-3 text-sm font-semibold text-ink">
        Identitas Utama
      </h2>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <BaseInput
          v-model="draft.profile.name"
          label="Nama Tampilan"
        />
        <BaseInput
          v-model="draft.profile.role"
          label="Peran / Jabatan"
        />
        <BaseInput
          v-model="draft.profile.email"
          type="email"
          label="Email Utama"
        />
        <BaseInput
          v-model="draft.profile.location"
          label="Lokasi"
        />
      </div>

      <BaseTextarea
        v-model="draft.profile.summary"
        label="Ringkasan Bio"
        :rows="3"
      />

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <BaseInput
          v-model="draft.profile.currentFocus"
          label="Fokus Saat Ini"
        />
        <BaseInput
          v-model="draft.profile.responseTime"
          label="Waktu Respon"
          :maxlength="120"
          placeholder="Contoh: Balasan rata-rata < 24 jam kerja"
        />
      </div>
    </BaseCard>

    <BaseCard class="space-y-4">
      <h2 class="border-b border-line pb-3 text-sm font-semibold text-ink">
        Headline Hero
      </h2>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <BaseInput
          v-model="draft.profile.headlineLead"
          label="Awal"
        />
        <BaseInput
          v-model="draft.profile.headlineItalic"
          label="Aksen"
        />
        <BaseInput
          v-model="draft.profile.headlineTail"
          label="Penutup"
        />
      </div>
    </BaseCard>

    <BaseCard class="space-y-4">
      <h2 class="border-b border-line pb-3 text-sm font-semibold text-ink">
        Status Ketersediaan &amp; CV
      </h2>

      <div class="space-y-3">
        <label class="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
          <input
            v-model="draft.profile.availableForWork"
            type="checkbox"
            class="size-4 accent-accent"
          >
          <span>Tampilkan badge "Available" di Hero &amp; Kontak</span>
        </label>

        <BaseInput
          v-model="draft.profile.availabilityNote"
          label="Catatan Ketersediaan"
          placeholder="Contoh: Terbuka untuk peran Frontend Engineer..."
        />
      </div>

      <div class="space-y-3 border-t border-line pt-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-semibold text-ink">
              File CV / Resume (PDF)
            </div>
            <p class="text-xs text-ink-muted">
              Tombol unduh CV otomatis muncul jika URL diisi.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <input
              ref="cvInputRef"
              type="file"
              accept="application/pdf"
              class="hidden"
              @change="onCvChange"
            >
            <BaseButton
              size="sm"
              :disabled="props.cvUploading"
              @click="triggerCvPick"
            >
              <AppIcon
                name="upload-simple"
                :active="props.cvUploading"
                :size="14"
              />
              <span>{{ props.cvUploading ? 'Mengunggah...' : 'Unggah PDF' }}</span>
            </BaseButton>

            <BaseButton
              v-if="draft.profile.cvUrl"
              variant="danger"
              size="sm"
              @click="emit('clearCv')"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
              <span>Hapus</span>
            </BaseButton>
          </div>
        </div>

        <p
          v-if="props.cvUploadError"
          role="alert"
          class="rounded-xl border border-danger/35 bg-danger/10 px-3 py-2 text-xs font-medium text-danger"
        >
          {{ props.cvUploadError }}
        </p>
        <p
          v-else-if="props.cvUploadSuccess"
          role="status"
          class="rounded-xl border border-status/35 bg-status-soft px-3 py-2 text-xs font-medium text-status"
        >
          {{ props.cvUploadSuccess }}
        </p>

        <BaseInput
          v-model="draft.profile.cvUrl"
          placeholder="/media/cv-rizki-mufid.pdf atau https://..."
        />
      </div>
    </BaseCard>
  </div>
</template>

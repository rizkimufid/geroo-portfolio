<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  draft: EditablePortfolioDraft
  mediaUploading: boolean
  mediaUploadError: string
  mediaUploadSuccess: string
}>()

const emit = defineEmits<{
  addExperience: []
  removeExperience: [index: number]
  addAchievement: [expIndex: number]
  removeAchievement: [expIndex: number, achIndex: number]
  uploadPhoto: [expIndex: number, file: File]
  addManualPhoto: [expIndex: number]
  removePhoto: [expIndex: number, photoIndex: number]
}>()

const fileInputRef = ref<HTMLInputElement | null>(null)
const pendingUploadIndex = ref<number | null>(null)

function triggerPhotoPick(expIndex: number) {
  pendingUploadIndex.value = expIndex
  fileInputRef.value?.click()
}

function onPhotoChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file && pendingUploadIndex.value !== null) {
    emit('uploadPhoto', pendingUploadIndex.value, file)
  }
  pendingUploadIndex.value = null
  input.value = ''
}
</script>

<template>
  <BaseCard class="space-y-4">
    <input
      ref="fileInputRef"
      type="file"
      accept="image/webp,image/png,image/jpeg,image/gif"
      class="hidden"
      @change="onPhotoChange"
    >

    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
      <div>
        <h2 class="text-sm font-semibold text-ink">
          Riwayat Pengalaman ({{ props.draft.experiences.length }})
        </h2>
        <p class="text-xs text-ink-muted">
          Tambahkan peran kerja, perusahaan, periode, pencapaian, dan foto bukti opsional.
        </p>
      </div>

      <BaseButton
        size="sm"
        @click="emit('addExperience')"
      >
        <AppIcon
          name="plus"
          :size="13"
        />
        <span>Tambah Pengalaman</span>
      </BaseButton>
    </div>

    <p
      v-if="props.mediaUploadError"
      role="alert"
      class="rounded-xl border border-danger/35 bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger"
    >
      {{ props.mediaUploadError }}
    </p>
    <p
      v-else-if="props.mediaUploadSuccess"
      role="status"
      class="rounded-xl border border-status/35 bg-status-soft px-3.5 py-2.5 text-xs font-medium text-status"
    >
      {{ props.mediaUploadSuccess }}
    </p>

    <div class="space-y-4">
      <BaseCard
        v-for="(exp, expIdx) in props.draft.experiences"
        :key="exp.id"
        variant="sunken"
        padding="sm"
        class="space-y-4"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <div class="min-w-0">
            <h3 class="truncate text-sm font-semibold text-ink">
              {{ exp.role || exp.company || `Pengalaman #${expIdx + 1}` }}
            </h3>
            <p class="text-xs text-ink-muted">
              {{ exp.company || 'Perusahaan belum diisi' }} · {{ exp.period || 'Periode belum diisi' }}
            </p>
          </div>
          <BaseButton
            variant="danger"
            size="sm"
            @click="emit('removeExperience', expIdx)"
          >
            <AppIcon
              name="trash"
              :size="13"
            />
            <span>Hapus</span>
          </BaseButton>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <BaseInput
            v-model="exp.role"
            label="Peran / Jabatan"
            placeholder="Frontend Developer"
          />
          <BaseInput
            v-model="exp.company"
            label="Perusahaan / Studio"
            placeholder="Nama perusahaan"
          />
          <BaseInput
            v-model="exp.period"
            label="Periode"
            placeholder="2024 — Sekarang"
          />
          <BaseInput
            v-model="exp.location"
            label="Lokasi"
            placeholder="Padang, Indonesia"
          />
        </div>

        <BaseTextarea
          v-model="exp.summary"
          label="Ringkasan Peran"
          :rows="2"
          placeholder="Ringkasan tanggung jawab utama..."
        />

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-ink-secondary">
              Poin Pencapaian ({{ exp.achievements.length }})
            </span>
            <BaseButton
              variant="secondary"
              size="sm"
              @click="emit('addAchievement', expIdx)"
            >
              <AppIcon
                name="plus"
                :size="12"
              />
              <span>Tambah Poin</span>
            </BaseButton>
          </div>

          <div
            v-for="(_, achIdx) in exp.achievements"
            :key="achIdx"
            class="flex items-start gap-2"
          >
            <BaseTextarea
              v-model="exp.achievements[achIdx]"
              :rows="2"
              placeholder="Tuliskan dampak atau hasil nyata..."
              class="min-w-0 flex-1"
            />
            <BaseButton
              variant="danger"
              size="sm"
              aria-label="Hapus poin pencapaian"
              class="size-8 !px-0"
              @click="emit('removeAchievement', expIdx, achIdx)"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
            </BaseButton>
          </div>
        </div>

        <!-- Optional Evidence Photos (max 12; first 3 visible with +N overflow) -->
        <div class="space-y-3 border-t border-line pt-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="block text-xs font-semibold text-ink">
                Foto Dokumentasi ({{ exp.photos.length }}/12)
              </span>
              <span class="block text-[11px] text-ink-muted">
                3 foto tampil di kartu, sisanya terbuka otomatis lewat tombol +N di lightbox.
              </span>
            </div>

            <div class="flex items-center gap-2">
              <BaseButton
                size="sm"
                :disabled="props.mediaUploading || exp.photos.length >= 12"
                @click="triggerPhotoPick(expIdx)"
              >
                <AppIcon
                  name="upload-simple"
                  :size="12"
                />
                <span>{{ props.mediaUploading && pendingUploadIndex === expIdx ? 'Mengunggah...' : 'Unggah Foto' }}</span>
              </BaseButton>
              <BaseButton
                variant="secondary"
                size="sm"
                :disabled="exp.photos.length >= 12"
                @click="emit('addManualPhoto', expIdx)"
              >
                URL Manual
              </BaseButton>
            </div>
          </div>

          <div
            v-if="exp.photos.length > 0"
            class="grid grid-cols-1 gap-3 md:grid-cols-3"
          >
            <BaseCard
              v-for="(photo, photoIdx) in exp.photos"
              :key="photo.id"
              padding="sm"
              class="space-y-2.5"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold text-ink-muted">
                  Foto {{ photoIdx + 1 }}
                </span>
                <BaseButton
                  variant="danger"
                  size="sm"
                  aria-label="Hapus foto dokumentasi"
                  class="size-7 !px-0"
                  @click="emit('removePhoto', expIdx, photoIdx)"
                >
                  <AppIcon
                    name="trash"
                    :size="12"
                  />
                </BaseButton>
              </div>

              <div
                v-if="photo.src"
                class="aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface-sunken"
              >
                <img
                  :src="photo.src"
                  :alt="photo.alt"
                  class="size-full object-cover"
                >
              </div>

              <BaseInput
                v-model="photo.src"
                size="sm"
                label="URL Foto"
                placeholder="/media/..."
              />
              <BaseInput
                v-model="photo.caption"
                size="sm"
                label="Caption"
                placeholder="Demo produk v2"
              />
              <BaseInput
                v-model="photo.tag"
                size="sm"
                label="Tag"
                placeholder="Tim / Demo / UI"
              />
            </BaseCard>
          </div>
        </div>
      </BaseCard>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  draft: EditablePortfolioDraft
  mediaUploading: boolean
  mediaUploadError: string
  mediaUploadSuccess: string
}>()

const emit = defineEmits<{
  uploadPortrait: [file: File]
  clearPortrait: []
  addParagraph: []
  removeParagraph: [index: number]
  addInterest: [tag: string]
  removeInterest: [index: number]
  uploadGalleryPhoto: [file: File]
  addManualGallery: []
  removeGalleryPhoto: [index: number]
  moveGalleryPhoto: [index: number, direction: -1 | 1]
}>()

const draft = computed(() => props.draft)
const portraitInputRef = ref<HTMLInputElement | null>(null)
const galleryInputRef = ref<HTMLInputElement | null>(null)
const newInterest = ref('')

function onPortraitChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    emit('uploadPortrait', file)
  }
  input.value = ''
}

function onGalleryChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    emit('uploadGalleryPhoto', file)
  }
  input.value = ''
}

function submitInterest() {
  if (!newInterest.value.trim()) {
    return
  }
  emit('addInterest', newInterest.value)
  newInterest.value = ''
}
</script>

<template>
  <div class="space-y-5">
    <!-- Quick Preview Header -->
    <BaseCard
      padding="sm"
      class="flex flex-wrap items-center justify-between gap-3"
    >
      <div>
        <h2 class="text-sm font-semibold text-ink">
          Konten Halaman Personal
        </h2>
        <p class="text-xs text-ink-muted">
          Tampil terpisah di halaman <strong>/about</strong> beserta foto pribadi &amp; galeri.
        </p>
      </div>
      <BaseButton
        to="/about"
        variant="secondary"
        size="sm"
      >
        <AppIcon
          name="arrow-up-right"
          :size="13"
        />
        <span>Lihat /about</span>
      </BaseButton>
    </BaseCard>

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

    <!-- Portrait Photo & Intro -->
    <BaseCard class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div>
          <h3 class="text-sm font-semibold text-ink">
            Foto Portrait Utama (4:5)
          </h3>
          <p class="text-xs text-ink-muted">
            Format WebP, PNG, atau JPG (maks. 6 MB).
          </p>
        </div>

        <div class="flex items-center gap-2">
          <input
            ref="portraitInputRef"
            type="file"
            accept="image/webp,image/png,image/jpeg,image/gif"
            class="hidden"
            @change="onPortraitChange"
          >
          <BaseButton
            size="sm"
            :disabled="props.mediaUploading"
            @click="portraitInputRef?.click()"
          >
            <AppIcon
              name="upload-simple"
              :active="props.mediaUploading"
              :size="13"
            />
            <span>{{ props.mediaUploading ? 'Mengunggah...' : 'Unggah Foto' }}</span>
          </BaseButton>

          <BaseButton
            v-if="draft.personal.portraitUrl"
            variant="danger"
            size="sm"
            @click="emit('clearPortrait')"
          >
            <AppIcon
              name="trash"
              :size="13"
            />
            <span>Lepas</span>
          </BaseButton>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-12">
        <div class="sm:col-span-4">
          <div class="aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-surface-sunken">
            <img
              v-if="draft.personal.portraitUrl"
              :src="draft.personal.portraitUrl"
              :alt="draft.personal.portraitAlt || draft.profile.name"
              class="size-full object-cover"
            >
            <div
              v-else
              class="flex size-full flex-col items-center justify-center gap-2 p-4 text-center"
            >
              <AppIcon
                name="image"
                :size="24"
                class="text-ink-faint"
              />
              <span class="text-xs text-ink-muted">Belum ada portrait</span>
            </div>
          </div>
        </div>

        <div class="space-y-4 sm:col-span-8">
          <BaseInput
            v-model="draft.personal.portraitUrl"
            label="URL Foto Portrait"
            placeholder="/media/foto-rizki.webp atau https://..."
          />
          <BaseInput
            v-model="draft.personal.portraitAlt"
            label="Alt Text"
            placeholder="Foto Rizki Mufid"
          />
          <BaseInput
            v-model="draft.personal.portraitCaption"
            label="Caption (Opsional)"
            placeholder="Padang, Indonesia"
          />
        </div>
      </div>
    </BaseCard>

    <!-- Headline, Intro & Story -->
    <BaseCard class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <h3 class="text-sm font-semibold text-ink">
          Cerita &amp; Narasi Personal
        </h3>
        <BaseButton
          variant="secondary"
          size="sm"
          @click="emit('addParagraph')"
        >
          <AppIcon
            name="plus"
            :size="13"
          />
          <span>Tambah Paragraf</span>
        </BaseButton>
      </div>

      <BaseInput
        v-model="draft.personal.headline"
        label="Headline Halaman /about"
      />
      <BaseTextarea
        v-model="draft.personal.intro"
        label="Intro Singkat"
        :rows="2"
      />

      <div class="space-y-3 pt-1">
        <div
          v-for="(_, idx) in draft.personal.storyParagraphs"
          :key="idx"
          class="flex items-start gap-2"
        >
          <BaseTextarea
            v-model="draft.personal.storyParagraphs[idx]"
            :label="`Paragraf ${idx + 1}`"
            :rows="3"
            class="min-w-0 flex-1"
          />
          <BaseButton
            variant="danger"
            size="sm"
            aria-label="Hapus paragraf"
            class="mt-6 size-9 shrink-0 !px-0"
            @click="emit('removeParagraph', idx)"
          >
            <AppIcon
              name="trash"
              :size="13"
            />
          </BaseButton>
        </div>
      </div>
    </BaseCard>

    <!-- Interests -->
    <BaseCard class="space-y-4">
      <h3 class="border-b border-line pb-3 text-sm font-semibold text-ink">
        Minat &amp; Ketertarikan ({{ draft.personal.interests.length }})
      </h3>

      <form
        class="flex items-center gap-2"
        @submit.prevent="submitInterest"
      >
        <BaseInput
          v-model="newInterest"
          placeholder="Contoh: UI Motion, Photography, Open Source..."
          class="min-w-0 flex-1"
        />
        <BaseButton
          type="submit"
          size="md"
        >
          Tambah
        </BaseButton>
      </form>

      <div
        v-if="draft.personal.interests.length > 0"
        class="flex flex-wrap gap-2"
      >
        <span
          v-for="(tag, idx) in draft.personal.interests"
          :key="tag"
          class="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-sunken px-3 py-1 text-xs font-medium text-ink"
        >
          <span>{{ tag }}</span>
          <button
            type="button"
            :aria-label="`Hapus ${tag}`"
            class="cursor-pointer text-ink-muted hover:text-danger"
            @click="emit('removeInterest', idx)"
          >
            <AppIcon
              name="x"
              :size="12"
            />
          </button>
        </span>
      </div>
    </BaseCard>

    <!-- Personal Photo Gallery -->
    <BaseCard class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div>
          <h3 class="text-sm font-semibold text-ink">
            Galeri Foto Pribadi ({{ draft.personal.gallery.length }})
          </h3>
          <p class="text-xs text-ink-muted">
            Ditampilkan sebagai grid + lightbox di halaman /about.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <input
            ref="galleryInputRef"
            type="file"
            accept="image/webp,image/png,image/jpeg,image/gif"
            class="hidden"
            @change="onGalleryChange"
          >
          <BaseButton
            size="sm"
            :disabled="props.mediaUploading"
            @click="galleryInputRef?.click()"
          >
            <AppIcon
              name="upload-simple"
              :active="props.mediaUploading"
              :size="13"
            />
            <span>Unggah Foto</span>
          </BaseButton>
          <BaseButton
            variant="secondary"
            size="sm"
            @click="emit('addManualGallery')"
          >
            URL Manual
          </BaseButton>
        </div>
      </div>

      <div
        v-if="draft.personal.gallery.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface-sunken/40 px-6 py-10 text-center"
      >
        <span class="inline-flex size-10 items-center justify-center rounded-full bg-surface text-ink-muted shadow-xs">
          <AppIcon
            name="image"
            :size="18"
          />
        </span>
        <p class="mt-3 text-sm font-medium text-ink">
          Galeri masih kosong
        </p>
        <p class="mt-1 text-xs text-ink-muted">
          Unggah foto pribadi, workspace, atau kegiatan komunitas untuk tampil di /about.
        </p>
      </div>

      <div
        v-else
        class="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <BaseCard
          v-for="(photo, idx) in draft.personal.gallery"
          :key="photo.id"
          variant="sunken"
          padding="sm"
          class="space-y-3"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold text-ink-muted">
              Foto #{{ idx + 1 }}
            </span>
            <div class="flex items-center gap-1">
              <BaseButton
                variant="secondary"
                size="sm"
                aria-label="Geser ke atas"
                :disabled="idx === 0"
                class="size-7 !px-0"
                @click="emit('moveGalleryPhoto', idx, -1)"
              >
                <AppIcon
                  name="arrow-left"
                  :size="12"
                />
              </BaseButton>
              <BaseButton
                variant="secondary"
                size="sm"
                aria-label="Geser ke bawah"
                :disabled="idx === draft.personal.gallery.length - 1"
                class="size-7 !px-0"
                @click="emit('moveGalleryPhoto', idx, 1)"
              >
                <AppIcon
                  name="arrow-right"
                  :size="12"
                />
              </BaseButton>
              <BaseButton
                variant="danger"
                size="sm"
                aria-label="Hapus foto"
                class="size-7 !px-0"
                @click="emit('removeGalleryPhoto', idx)"
              >
                <AppIcon
                  name="trash"
                  :size="12"
                />
              </BaseButton>
            </div>
          </div>

          <div
            v-if="photo.src"
            class="aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-surface"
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
          />
          <BaseInput
            v-model="photo.alt"
            size="sm"
            label="Alt Text"
          />
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <BaseInput
              v-model="photo.caption"
              size="sm"
              label="Caption"
            />
            <BaseInput
              v-model="photo.tag"
              size="sm"
              label="Tag"
              placeholder="Komunitas"
            />
          </div>
        </BaseCard>
      </div>
    </BaseCard>
  </div>
</template>

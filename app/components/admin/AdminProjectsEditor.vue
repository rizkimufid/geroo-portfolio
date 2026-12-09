<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  draft: EditablePortfolioDraft
  selectedProjectIndex: number
  mediaUploading: boolean
  mediaUploadError: string
  mediaUploadSuccess: string
}>()

const emit = defineEmits<{
  selectProject: [index: number]
  addProject: []
  removeProject: [index: number]
  toggleStack: [projectIndex: number, stackId: string]
  addMetric: [projectIndex: number]
  removeMetric: [projectIndex: number, metricIndex: number]
  initMedia: [projectIndex: number]
  uploadMedia: [projectIndex: number, file: File]
  clearMedia: [projectIndex: number]
}>()

const fileInputRef = ref<HTMLInputElement | null>(null)

function triggerFilePick() {
  fileInputRef.value?.click()
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    emit('uploadMedia', props.selectedProjectIndex, file)
  }
  input.value = ''
}

const currentProject = computed(
  () => props.draft.projects[props.selectedProjectIndex] ?? props.draft.projects[0],
)
</script>

<template>
  <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
    <aside class="space-y-3 rounded-2xl border border-line bg-surface p-5 lg:col-span-4">
      <div class="flex items-center justify-between border-b border-line pb-3">
        <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Daftar Proyek ({{ props.draft.projects.length }})
        </h2>
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-surface-sunken px-2.5 py-1 text-xs font-semibold text-ink hover:border-line-strong"
          @click="emit('addProject')"
        >
          <AppIcon
            name="plus"
            :size="14"
          />
          <span>Tambah</span>
        </button>
      </div>

      <div class="space-y-2">
        <button
          v-for="(proj, idx) in props.draft.projects"
          :key="`${proj.slug}-${idx}`"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-colors"
          :class="
            idx === props.selectedProjectIndex
              ? 'border-accent bg-accent-soft/80 text-ink'
              : 'border-line bg-paper text-ink-secondary hover:border-line-strong'
          "
          @click="emit('selectProject', idx)"
        >
          <div class="min-w-0">
            <div class="font-mono text-[10px] text-accent">
              {{ proj.indexLabel }} · {{ proj.year }}
            </div>
            <div class="truncate text-sm font-semibold text-ink">
              {{ proj.title }}
            </div>
          </div>
          <AppIcon
            name="folder-notch"
            :active="idx === props.selectedProjectIndex"
            :size="16"
            :class="idx === props.selectedProjectIndex ? 'text-accent' : 'text-ink-faint'"
          />
        </button>
      </div>
    </aside>

    <div
      v-if="currentProject"
      class="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-7 lg:col-span-8"
    >
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h3 class="font-serif text-2xl text-ink">
            Edit Studi Kasus: {{ currentProject.title }}
          </h3>
          <p class="font-mono text-xs text-ink-muted">
            /projects/{{ currentProject.slug }}
          </p>
        </div>

        <button
          v-if="props.draft.projects.length > 1"
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-ink hover:bg-accent hover:text-surface"
          @click="emit('removeProject', props.selectedProjectIndex)"
        >
          <AppIcon
            name="trash"
            :size="14"
          />
          <span>Hapus Proyek</span>
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Judul Proyek
          </label>
          <input
            v-model="currentProject.title"
            type="text"
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
          >
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            URL Slug
          </label>
          <input
            v-model="currentProject.slug"
            type="text"
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 font-mono text-sm text-ink focus:border-ink focus:outline-none"
          >
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Kategori
          </label>
          <input
            v-model="currentProject.category"
            type="text"
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
          >
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              Tahun
            </label>
            <input
              v-model="currentProject.year"
              type="text"
              class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 font-mono text-sm text-ink focus:border-ink focus:outline-none"
            >
          </div>
          <label class="mt-6 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink">
            <input
              v-model="currentProject.featured"
              type="checkbox"
              class="size-4 accent-accent"
            >
            <span>Flagship</span>
          </label>
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Tagline Singkat
        </label>
        <input
          v-model="currentProject.tagline"
          type="text"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
        >
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-accent">
            Masalah / Tantangan
          </label>
          <textarea
            v-model="currentProject.problem"
            rows="3"
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-status">
            Solusi yang Dibangun
          </label>
          <textarea
            v-model="currentProject.solution"
            rows="3"
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <div class="space-y-3 rounded-xl border border-line bg-surface-sunken/60 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-ink">
              Media Preview (Video MP4/WebM · GIF · Gambar)
            </div>
            <p class="text-[11px] text-ink-muted">
              Tampil interaktif di kartu proyek, Inspector Sheet, &amp; halaman studi kasus.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input
              ref="fileInputRef"
              type="file"
              accept="video/mp4,video/webm,image/gif,image/webp,image/png,image/jpeg"
              class="hidden"
              @change="onFileChange"
            >

            <button
              type="button"
              :disabled="props.mediaUploading"
              class="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-accent disabled:opacity-60"
              @click="triggerFilePick"
            >
              <AppIcon
                name="upload-simple"
                :active="props.mediaUploading"
                :size="14"
              />
              <span>{{ props.mediaUploading ? 'Mengunggah...' : 'Unggah File' }}</span>
            </button>

            <button
              v-if="!currentProject.media"
              type="button"
              class="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-line-strong hover:text-ink"
              @click="emit('initMedia', props.selectedProjectIndex)"
            >
              <span>Atur URL Manual</span>
            </button>

            <button
              v-else
              type="button"
              class="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-ink hover:bg-accent hover:text-surface"
              @click="emit('clearMedia', props.selectedProjectIndex)"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
              <span>Hapus Media</span>
            </button>
          </div>
        </div>

        <p
          v-if="props.mediaUploadError"
          role="alert"
          class="rounded-lg border border-accent/40 bg-accent-soft px-3 py-2 text-xs font-medium text-accent-ink"
        >
          {{ props.mediaUploadError }}
        </p>

        <p
          v-else-if="props.mediaUploadSuccess"
          role="status"
          class="rounded-lg border border-status/40 bg-status-soft px-3 py-2 text-xs font-medium text-status"
        >
          {{ props.mediaUploadSuccess }}
        </p>

        <div
          v-if="currentProject.media"
          class="space-y-3 pt-1"
        >
          <ProjectMediaPreview
            v-if="currentProject.media.src"
            :media="currentProject.media"
            :title="currentProject.title"
          />

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div class="sm:col-span-3">
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Tipe Media
              </label>
              <select
                v-model="currentProject.media.type"
                class="mt-1 w-full rounded-lg border border-line bg-surface px-2.5 py-2 font-mono text-xs text-ink"
              >
                <option value="video">
                  video (MP4/WebM)
                </option>
                <option value="gif">
                  gif (Animasi)
                </option>
                <option value="image">
                  image (Statis)
                </option>
              </select>
            </div>

            <div class="sm:col-span-9">
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                URL Media (/api/cms/media/... atau https://...)
              </label>
              <input
                v-model="currentProject.media.src"
                type="text"
                placeholder="/api/cms/media/demo-form-builder.mp4"
                class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-ink"
              >
            </div>

            <div class="sm:col-span-6">
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Caption Singkat (Opsional)
              </label>
              <input
                v-model="currentProject.media.caption"
                type="text"
                placeholder="Demo singkat alur drag-and-drop JSON Schema..."
                class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink"
              >
            </div>

            <div class="sm:col-span-6">
              <label class="block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Alt Text / Poster URL (Opsional)
              </label>
              <input
                v-model="currentProject.media.alt"
                type="text"
                placeholder="Preview interaktif aplikasi"
                class="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink"
              >
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Live URL (Opsional)
          </label>
          <input
            v-model="currentProject.liveUrl"
            type="url"
            placeholder="https://..."
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 font-mono text-xs text-ink focus:border-ink focus:outline-none"
          >
        </div>
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Repo URL (Opsional)
          </label>
          <input
            v-model="currentProject.repoUrl"
            type="url"
            placeholder="https://github.com/..."
            class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2 font-mono text-xs text-ink focus:border-ink focus:outline-none"
          >
        </div>
      </div>

      <div class="space-y-2">
        <div class="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          Tech Stack Terkait
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="tech in props.draft.stackItems"
            :key="tech.id"
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors"
            :class="
              currentProject.stackIds.includes(tech.id)
                ? 'border-accent bg-accent-soft font-semibold text-accent-ink'
                : 'border-line bg-paper text-ink-muted hover:border-line-strong'
            "
            @click="emit('toggleStack', props.selectedProjectIndex, tech.id)"
          >
            <AppIcon
              :name="tech.icon"
              :active="currentProject.stackIds.includes(tech.id)"
              :size="13"
            />
            <span>{{ tech.name }}</span>
          </button>
        </div>
      </div>

      <div class="space-y-2.5 border-t border-line pt-4">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            Metrik Hasil ({{ currentProject.metrics.length }})
          </span>
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-surface-sunken px-2.5 py-1 text-xs font-medium text-ink"
            @click="emit('addMetric', props.selectedProjectIndex)"
          >
            <AppIcon
              name="plus"
              :size="13"
            />
            <span>Tambah Metrik</span>
          </button>
        </div>

        <div
          v-for="(metric, mIdx) in currentProject.metrics"
          :key="mIdx"
          class="grid grid-cols-1 gap-2 rounded-xl border border-line bg-paper p-3 sm:grid-cols-12"
        >
          <input
            v-model="metric.label"
            type="text"
            placeholder="Label"
            class="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-ink sm:col-span-4"
          >
          <input
            v-model="metric.value"
            type="text"
            placeholder="Nilai (misal 98/100)"
            class="rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-ink sm:col-span-3"
          >
          <input
            v-model="metric.context"
            type="text"
            placeholder="Konteks singkat"
            class="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-ink sm:col-span-4"
          >
          <button
            type="button"
            aria-label="Hapus metrik"
            class="inline-flex cursor-pointer items-center justify-center rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-accent sm:col-span-1"
            @click="emit('removeMetric', props.selectedProjectIndex, mIdx)"
          >
            <AppIcon
              name="trash"
              :size="14"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

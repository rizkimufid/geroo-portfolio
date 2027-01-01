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
const viewMode = ref<'list' | 'edit'>('list')
const searchQuery = ref('')
const listFilter = ref<'all' | 'featured' | 'with-media'>('all')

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

function openEditProject(index: number) {
  emit('selectProject', index)
  viewMode.value = 'edit'
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handleAddProject() {
  emit('addProject')
  viewMode.value = 'edit'
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handleRemoveProject(index: number) {
  emit('removeProject', index)
  if (viewMode.value === 'edit' && props.draft.projects.length <= 1) {
    viewMode.value = 'list'
  }
}

const indexedProjects = computed(() =>
  props.draft.projects.map((proj, originalIndex) => ({ proj, originalIndex })),
)

const filteredProjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return indexedProjects.value.filter(({ proj }) => {
    if (listFilter.value === 'featured' && !proj.featured) {
      return false
    }
    if (listFilter.value === 'with-media' && !proj.media?.src) {
      return false
    }
    if (!q) {
      return true
    }
    return (
      proj.title.toLowerCase().includes(q)
      || proj.slug.toLowerCase().includes(q)
      || proj.category.toLowerCase().includes(q)
      || proj.year.toLowerCase().includes(q)
    )
  })
})

const currentProject = computed(
  () => props.draft.projects[props.selectedProjectIndex] ?? props.draft.projects[0],
)
</script>

<template>
  <div class="space-y-5">
    <!-- VIEW 1: Clean Full-Width Table List -->
    <BaseCard
      v-if="viewMode === 'list'"
      padding="none"
      class="overflow-hidden"
    >
      <!-- Toolbar -->
      <div class="flex flex-col gap-3 border-b border-line px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div class="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
          <div class="relative w-full sm:max-w-xs">
            <AppIcon
              name="magnifying-glass"
              :size="14"
              class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
            />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Cari judul, slug, kategori..."
              class="h-9 w-full rounded-xl border border-line bg-surface pr-3 pl-9 text-xs text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
            >
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button
              v-for="opt in [
                { id: 'all', label: 'Semua' },
                { id: 'featured', label: 'Unggulan' },
                { id: 'with-media', label: 'Ada Media' },
              ] as const"
              :key="opt.id"
              type="button"
              class="h-8 cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors"
              :class="
                listFilter === opt.id
                  ? 'border-accent bg-accent text-white dark:text-[#0b0f19]'
                  : 'border-line bg-surface text-ink-secondary hover:text-ink'
              "
              @click="listFilter = opt.id"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <BaseButton
          size="sm"
          @click="handleAddProject"
        >
          <AppIcon
            name="plus"
            :size="13"
          />
          <span>Tambah Proyek</span>
        </BaseButton>
      </div>

      <!-- Data Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-line bg-surface-sunken/55 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            <tr>
              <th class="w-12 px-4 py-3 sm:px-5">
                #
              </th>
              <th class="px-4 py-3">
                Proyek
              </th>
              <th class="hidden px-4 py-3 md:table-cell">
                Kategori
              </th>
              <th class="hidden px-4 py-3 sm:table-cell">
                Tahun
              </th>
              <th class="hidden px-4 py-3 lg:table-cell">
                Status
              </th>
              <th class="px-4 py-3 text-right sm:px-5">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody class="divide-y divide-line">
            <tr
              v-for="{ proj, originalIndex } in filteredProjects"
              :key="`${proj.slug}-${originalIndex}`"
              class="transition-colors hover:bg-surface-sunken/45"
            >
              <td class="px-4 py-3.5 text-xs font-semibold text-ink-faint tabular-nums sm:px-5">
                {{ proj.indexLabel }}
              </td>

              <td class="min-w-[200px] px-4 py-3.5">
                <div class="font-semibold text-ink">
                  {{ proj.title }}
                </div>
                <div class="text-xs text-ink-muted">
                  /projects/{{ proj.slug }}
                </div>
              </td>

              <td class="hidden px-4 py-3.5 text-xs text-ink-secondary md:table-cell">
                {{ proj.category }}
              </td>

              <td class="hidden whitespace-nowrap px-4 py-3.5 text-xs font-medium text-ink-secondary tabular-nums sm:table-cell">
                {{ proj.year }}
              </td>

              <td class="hidden px-4 py-3.5 lg:table-cell">
                <div class="flex items-center gap-1.5">
                  <BaseBadge
                    v-if="proj.featured"
                    tone="accent"
                  >
                    Utama
                  </BaseBadge>
                  <BaseBadge
                    v-if="proj.media?.src"
                    tone="success"
                  >
                    Media
                  </BaseBadge>
                  <span
                    v-if="!proj.featured && !proj.media?.src"
                    class="text-xs text-ink-faint"
                  >
                    —
                  </span>
                </div>
              </td>

              <td class="px-4 py-3.5 sm:px-5">
                <div class="flex items-center justify-end gap-1.5">
                  <BaseButton
                    variant="secondary"
                    size="sm"
                    @click="openEditProject(originalIndex)"
                  >
                    <AppIcon
                      name="pencil-simple"
                      :size="13"
                    />
                    <span>Edit</span>
                  </BaseButton>

                  <BaseButton
                    :to="`/projects/${proj.slug}`"
                    variant="ghost"
                    size="sm"
                    aria-label="Preview halaman proyek"
                    class="size-8 !px-0"
                  >
                    <AppIcon
                      name="arrow-up-right"
                      :size="14"
                    />
                  </BaseButton>

                  <BaseButton
                    v-if="props.draft.projects.length > 1"
                    variant="danger"
                    size="sm"
                    aria-label="Hapus proyek"
                    class="size-8 !px-0"
                    @click="handleRemoveProject(originalIndex)"
                  >
                    <AppIcon
                      name="trash"
                      :size="13"
                    />
                  </BaseButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div
          v-if="filteredProjects.length === 0"
          class="px-5 py-12 text-center text-sm text-ink-muted"
        >
          Tidak ada proyek yang cocok dengan pencarian atau filter.
        </div>
      </div>

      <div class="border-t border-line bg-surface-sunken/35 px-4 py-2.5 text-xs text-ink-muted sm:px-5">
        Menampilkan {{ filteredProjects.length }} dari {{ props.draft.projects.length }} proyek.
      </div>
    </BaseCard>

    <!-- VIEW 2: Full-Width Dedicated Edit Form -->
    <div
      v-else-if="currentProject"
      class="space-y-5"
    >
      <!-- Header Summary Bar -->
      <BaseCard
        padding="sm"
        class="flex flex-wrap items-center justify-between gap-3"
      >
        <div class="flex min-w-0 items-center gap-3">
          <BaseButton
            variant="secondary"
            size="sm"
            @click="viewMode = 'list'"
          >
            <AppIcon
              name="arrow-left"
              :size="13"
            />
            <span>Kembali</span>
          </BaseButton>

          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-display truncate text-base font-bold tracking-tight text-ink sm:text-lg">
                {{ currentProject.title }}
              </h3>
              <BaseBadge
                v-if="currentProject.featured"
                tone="accent"
              >
                Unggulan
              </BaseBadge>
            </div>
            <p class="truncate text-xs text-ink-muted">
              /projects/{{ currentProject.slug }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <BaseButton
            :to="`/projects/${currentProject.slug}`"
            variant="secondary"
            size="sm"
          >
            <AppIcon
              name="arrow-up-right"
              :size="13"
            />
            <span>Lihat Halaman</span>
          </BaseButton>

          <BaseButton
            v-if="props.draft.projects.length > 1"
            variant="danger"
            size="sm"
            @click="handleRemoveProject(props.selectedProjectIndex)"
          >
            <AppIcon
              name="trash"
              :size="13"
            />
            <span>Hapus</span>
          </BaseButton>
        </div>
      </BaseCard>

      <!-- Card 1: Basic Info -->
      <BaseCard class="space-y-4">
        <h4 class="border-b border-line pb-3 text-sm font-semibold text-ink">
          Informasi Dasar
        </h4>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <BaseInput
            v-model="currentProject.title"
            label="Judul Proyek"
            class="lg:col-span-2"
          />
          <BaseInput
            v-model="currentProject.year"
            label="Tahun"
          />
          <BaseInput
            v-model="currentProject.slug"
            label="Slug URL"
          />
          <BaseInput
            v-model="currentProject.category"
            label="Kategori"
          />
          <BaseInput
            v-model="currentProject.role"
            label="Peran"
            placeholder="Frontend Developer"
          />
        </div>

        <label class="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface-sunken/50 p-3.5">
          <input
            v-model="currentProject.featured"
            type="checkbox"
            class="mt-0.5 size-4 accent-accent"
          >
          <span>
            <span class="block text-sm font-semibold text-ink">Tandai sebagai Proyek Unggulan</span>
            <span class="block text-xs text-ink-muted">Proyek unggulan ditampilkan menonjol di kartu utama halaman Karya Pilihan.</span>
          </span>
        </label>
      </BaseCard>

      <!-- Card 2: Narrative -->
      <BaseCard class="space-y-4">
        <h4 class="border-b border-line pb-3 text-sm font-semibold text-ink">
          Narasi Studi Kasus
        </h4>

        <BaseInput
          v-model="currentProject.tagline"
          label="Tagline Singkat"
          placeholder="Ringkasan 1 kalimat tentang dampak atau inti proyek..."
        />

        <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <BaseTextarea
            v-model="currentProject.problem"
            label="Masalah / Tantangan"
            :rows="4"
          />
          <BaseTextarea
            v-model="currentProject.solution"
            label="Solusi yang Dibangun"
            :rows="4"
          />
        </div>

        <div class="grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-2">
          <BaseInput
            v-model="currentProject.liveUrl"
            type="url"
            label="Live URL"
            placeholder="https://..."
          />
          <BaseInput
            v-model="currentProject.repoUrl"
            type="url"
            label="Repository URL"
            placeholder="https://github.com/..."
          />
        </div>
      </BaseCard>

      <!-- Card 3: Media Preview -->
      <BaseCard class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <div>
            <h4 class="text-sm font-semibold text-ink">
              Media Preview
            </h4>
            <p class="text-xs text-ink-muted">
              Video MP4/WebM, GIF animasi, atau gambar rasio 16:10.
            </p>
          </div>

          <div class="flex items-center gap-2">
            <input
              ref="fileInputRef"
              type="file"
              accept="video/mp4,video/webm,image/gif,image/webp,image/png,image/jpeg"
              class="hidden"
              @change="onFileChange"
            >
            <BaseButton
              size="sm"
              :disabled="props.mediaUploading"
              @click="triggerFilePick"
            >
              <AppIcon
                name="upload-simple"
                :active="props.mediaUploading"
                :size="13"
              />
              <span>{{ props.mediaUploading ? 'Mengunggah...' : 'Unggah File' }}</span>
            </BaseButton>

            <BaseButton
              v-if="!currentProject.media"
              variant="secondary"
              size="sm"
              @click="emit('initMedia', props.selectedProjectIndex)"
            >
              URL Manual
            </BaseButton>

            <BaseButton
              v-else
              variant="danger"
              size="sm"
              @click="emit('clearMedia', props.selectedProjectIndex)"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
              <span>Lepas Media</span>
            </BaseButton>
          </div>
        </div>

        <p
          v-if="props.mediaUploadError"
          role="alert"
          class="rounded-xl border border-danger/35 bg-danger/10 px-3 py-2 text-xs font-medium text-danger"
        >
          {{ props.mediaUploadError }}
        </p>

        <p
          v-else-if="props.mediaUploadSuccess"
          role="status"
          class="rounded-xl border border-status/35 bg-status-soft px-3 py-2 text-xs font-medium text-status"
        >
          {{ props.mediaUploadSuccess }}
        </p>

        <div
          v-if="!currentProject.media"
          class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface-sunken/40 px-6 py-10 text-center"
        >
          <span class="inline-flex size-10 items-center justify-center rounded-full bg-surface text-ink-muted shadow-xs">
            <AppIcon
              name="film-strip"
              :size="18"
            />
          </span>
          <p class="mt-3 text-sm font-medium text-ink">
            Belum ada media preview
          </p>
          <p class="mt-1 text-xs text-ink-muted">
            Unggah video MP4/WebM, GIF, atau gambar untuk memperkaya halaman studi kasus.
          </p>
        </div>

        <div
          v-else
          class="space-y-4"
        >
          <ProjectMediaPreview
            v-if="currentProject.media.src"
            :media="currentProject.media"
            :title="currentProject.title"
          />

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div class="space-y-1.5 sm:col-span-3">
              <label class="block text-xs font-medium text-ink-secondary">Tipe Media</label>
              <select
                v-model="currentProject.media.type"
                class="h-10 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink focus:border-accent focus:outline-none"
              >
                <option value="video">
                  Video
                </option>
                <option value="gif">
                  GIF Animasi
                </option>
                <option value="image">
                  Gambar
                </option>
              </select>
            </div>

            <BaseInput
              v-model="currentProject.media.src"
              label="URL Media"
              placeholder="/media/demo-form-builder.mp4"
              class="sm:col-span-9"
            />
            <BaseInput
              v-model="currentProject.media.caption"
              label="Caption (Opsional)"
              class="sm:col-span-6"
            />
            <BaseInput
              v-model="currentProject.media.alt"
              label="Alt Text"
              class="sm:col-span-6"
            />
          </div>
        </div>
      </BaseCard>

      <!-- Card 4: Tech Stack & Metrics Side-by-Side on Wide Screens -->
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BaseCard class="space-y-4 lg:col-span-5">
          <div class="flex items-center justify-between border-b border-line pb-3">
            <h4 class="text-sm font-semibold text-ink">
              Tech Stack Terkait
            </h4>
            <BaseBadge tone="accent">
              {{ currentProject.stackIds.length }} dipilih
            </BaseBadge>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="tech in props.draft.stackItems"
              :key="tech.id"
              type="button"
              class="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors"
              :class="
                currentProject.stackIds.includes(tech.id)
                  ? 'border-accent bg-accent text-white dark:text-[#0b0f19]'
                  : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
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
        </BaseCard>

        <BaseCard class="space-y-4 lg:col-span-7">
          <div class="flex items-center justify-between border-b border-line pb-3">
            <div>
              <h4 class="text-sm font-semibold text-ink">
                Metrik Hasil ({{ currentProject.metrics.length }})
              </h4>
              <p class="text-xs text-ink-muted">
                Disarankan 3 metrik utama agar seimbang di kartu.
              </p>
            </div>
            <BaseButton
              variant="secondary"
              size="sm"
              @click="emit('addMetric', props.selectedProjectIndex)"
            >
              <AppIcon
                name="plus"
                :size="13"
              />
              <span>Tambah</span>
            </BaseButton>
          </div>

          <div class="space-y-3">
            <BaseCard
              v-for="(metric, mIdx) in currentProject.metrics"
              :key="mIdx"
              variant="sunken"
              padding="sm"
              class="space-y-2.5"
            >
              <div class="flex items-end gap-2">
                <BaseInput
                  v-model="metric.label"
                  label="Label"
                  placeholder="Target KPI"
                  class="min-w-0 flex-1"
                />
                <BaseInput
                  v-model="metric.value"
                  label="Nilai"
                  placeholder="+80%"
                  class="w-32 shrink-0"
                />
                <BaseButton
                  variant="danger"
                  size="sm"
                  aria-label="Hapus metrik"
                  class="h-10 w-10 shrink-0 !px-0"
                  @click="emit('removeMetric', props.selectedProjectIndex, mIdx)"
                >
                  <AppIcon
                    name="trash"
                    :size="14"
                  />
                </BaseButton>
              </div>
              <BaseInput
                v-model="metric.context"
                label="Konteks"
                placeholder="Penjelasan singkat dampak metrik ini..."
              />
            </BaseCard>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

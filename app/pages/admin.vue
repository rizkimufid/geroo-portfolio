<script setup lang="ts">
import type { AdminTabId } from '~~/shared/types/cms'
import type { AppIconName } from '~~/shared/types/icons'

// Halaman admin hanya tersedia saat development (npm run dev).
definePageMeta({
  middleware: () => {
    if (!import.meta.dev) {
      return abortNavigation(
        createError({ statusCode: 404, statusMessage: 'Halaman tidak ditemukan.' }),
      )
    }
  },
})

const {
  authenticated,
  isDevFallback,
  checking,
  submitting,
  authError,
  passwordInput,
  checkSession,
  login,
  logout,
} = useAdminAuth()

const { isDark, toggleTheme } = useTheme()
const { confirm } = useConfirmDialog()

const {
  activeTab,
  selectedProjectIndex,
  iconPickerStackIndex,
  iconPickerTarget,
  iconPickerSuggestedIcon,
  draft,
  isDirty,
  saveStatus,
  saveMessage,
  setTab,
  selectProject,
  loadLatestIntoDraft,
  addProject,
  requestRemoveProject,
  toggleProjectStack,
  addProjectMetric,
  removeProjectMetric,
  mediaUploading,
  mediaUploadError,
  mediaUploadSuccess,
  initManualProjectMedia,
  uploadAndAttachProjectMedia,
  requestClearProjectMedia,
  openIconPicker,
  closeIconPicker,
  selectStackIcon,
  autoSuggestStackIcon,
  addStackItem,
  requestRemoveStackItem,
  addExperience,
  requestRemoveExperience,
  addAchievement,
  removeAchievement,
  uploadAndAddExperiencePhoto,
  addManualExperiencePhoto,
  requestRemoveExperiencePhoto,
  addPrinciple,
  requestRemovePrinciple,
  addEducation,
  requestRemoveEducation,
  cvUploading,
  cvUploadError,
  cvUploadSuccess,
  uploadAndAttachCv,
  clearCvUrl,
  uploadAndAttachPortrait,
  requestClearPortrait,
  addStoryParagraph,
  removeStoryParagraph,
  addPersonalInterest,
  removePersonalInterest,
  uploadAndAddGalleryPhoto,
  addManualGalleryPhoto,
  requestRemoveGalleryPhoto,
  moveGalleryPhoto,
  saveDraft,
  requestResetToDefault,
} = useCmsEditor()

const ADMIN_TABS: readonly { id: AdminTabId, label: string, description: string, icon: AppIconName }[] = [
  { id: 'profile', label: 'Profil', description: 'Identitas utama, headline hero, bio, dan file CV.', icon: 'compass' },
  { id: 'personal', label: 'Personal', description: 'Foto portrait, cerita, minat, dan galeri untuk halaman /about.', icon: 'image' },
  { id: 'projects', label: 'Studi Kasus', description: 'Kelola daftar proyek, media preview, stack, dan metrik.', icon: 'folder-notch' },
  { id: 'stack', label: 'Tech Stack', description: 'Atur teknologi, kategori layer, dan ikon.', icon: 'stack' },
  { id: 'experience', label: 'Pengalaman', description: 'Riwayat kerja, periode, dan pencapaian utama.', icon: 'briefcase' },
  { id: 'craft', label: 'Prinsip & Edukasi', description: 'Standar kerja, pendidikan, dan pengalaman organisasi.', icon: 'graduation-cap' },
]

const currentTabMeta = computed(() =>
  ADMIN_TABS.find(tab => tab.id === activeTab.value) ?? ADMIN_TABS[0]!,
)

useSeoMeta({
  title: 'Admin CMS | Geroo',
  robots: 'noindex, nofollow',
})

onMounted(async () => {
  await checkSession()
  if (authenticated.value) {
    await loadLatestIntoDraft()
  }
})

async function handleLoginSubmit() {
  const ok = await login()
  if (ok) {
    setTab('profile')
    await loadLatestIntoDraft()
  }
}

async function handleLogoutClick() {
  if (isDirty.value) {
    const ok = await confirm({
      title: 'Keluar Tanpa Menyimpan?',
      description: 'Masih ada perubahan yang belum disimpan di CMS. Jika keluar sekarang, perubahan tersebut akan hilang.',
      confirmLabel: 'Tetap Keluar',
      cancelLabel: 'Kembali Edit',
      tone: 'danger',
      icon: 'sign-out',
    })
    if (!ok) {
      return
    }
  }
  await logout()
}
</script>

<template>
  <div class="min-h-dvh bg-surface-sunken">
    <!-- Checking session -->
    <div
      v-if="checking"
      class="flex min-h-dvh items-center justify-center px-4"
    >
      <div class="rounded-2xl border border-line bg-surface px-5 py-3 text-sm text-ink-muted">
        Memeriksa sesi admin...
      </div>
    </div>

    <!-- Standalone Login Screen (no scrollbar, no public header/footer) -->
    <div
      v-else-if="!authenticated"
      class="flex min-h-dvh items-center justify-center px-4 py-8"
    >
      <AdminLoginCard
        :password="passwordInput"
        :submitting="submitting"
        :error-message="authError"
        :is-dev-fallback="isDevFallback"
        @update:password="passwordInput = $event"
        @submit="handleLoginSubmit"
      />
    </div>

    <!-- Standalone Full-Viewport SaaS Dashboard Shell -->
    <div
      v-else
      class="flex min-h-dvh flex-col md:flex-row"
    >
      <!-- Persistent Left Sidebar -->
      <aside class="w-full shrink-0 border-b border-line bg-surface md:sticky md:top-0 md:flex md:h-dvh md:w-60 md:flex-col md:justify-between md:border-r md:border-b-0">
        <div>
          <!-- Brand Header -->
          <div class="flex h-14 items-center justify-between border-b border-line px-4">
            <NuxtLink
              to="/admin"
              class="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-ink"
            >
              <span>geroo<span class="text-accent">.</span></span>
              <span class="rounded border border-line bg-surface-sunken px-1.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                CMS
              </span>
            </NuxtLink>

            <button
              type="button"
              :aria-label="isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
              class="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
              @click="toggleTheme"
            >
              <span class="inline-flex dark:hidden">
                <AppIcon
                  name="moon"
                  :size="14"
                />
              </span>
              <span class="hidden dark:inline-flex">
                <AppIcon
                  name="sun"
                  :size="14"
                />
              </span>
            </button>
          </div>

          <!-- Nav Links -->
          <div class="p-2.5">
            <div class="mb-1.5 hidden px-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink-faint md:block">
              Konten
            </div>
            <nav
              aria-label="Navigasi CMS"
              class="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible"
            >
              <button
                v-for="tab in ADMIN_TABS"
                :key="tab.id"
                type="button"
                class="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full px-3.5 py-2 text-left text-sm font-medium transition-colors"
                :class="
                  activeTab === tab.id
                    ? 'bg-accent-soft text-accent-ink'
                    : 'text-ink-secondary hover:bg-surface-sunken hover:text-ink'
                "
                @click="setTab(tab.id)"
              >
                <AppIcon
                  :name="tab.icon"
                  :active="activeTab === tab.id"
                  :size="16"
                  :class="activeTab === tab.id ? 'text-accent' : 'text-ink-muted'"
                />
                <span class="whitespace-nowrap">{{ tab.label }}</span>
              </button>
            </nav>
          </div>
        </div>

        <!-- Sidebar Bottom Actions -->
        <div class="hidden space-y-0.5 border-t border-line p-2.5 md:block">
          <NuxtLink
            to="/"
            class="flex items-center gap-2.5 rounded-full px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-sunken hover:text-ink"
          >
            <AppIcon
              name="arrow-up-right"
              :size="15"
              class="text-ink-muted"
            />
            <span>Lihat Portfolio</span>
          </NuxtLink>

          <button
            type="button"
            class="flex w-full cursor-pointer items-center gap-2.5 rounded-full px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-danger/10 hover:text-danger"
            @click="handleLogoutClick"
          >
            <AppIcon
              name="sign-out"
              :size="15"
            />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      <!-- Main Workspace -->
      <div class="min-w-0 flex-1">
        <!-- Sticky Top Action Bar -->
        <header class="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur-sm sm:px-6">
          <div class="flex min-w-0 items-center gap-2.5">
            <h1 class="font-display truncate text-base font-bold tracking-tight text-ink sm:text-lg">
              {{ currentTabMeta.label }}
            </h1>
            <BaseBadge
              v-if="isDirty"
              tone="warning"
              dot
            >
              Belum disimpan
            </BaseBadge>
            <BaseBadge
              v-else
              tone="success"
              dot
            >
              Tersimpan
            </BaseBadge>
          </div>

          <div class="flex shrink-0 items-center gap-2">
            <BaseButton
              to="/"
              variant="secondary"
              size="sm"
              class="md:hidden"
            >
              <AppIcon
                name="arrow-up-right"
                :size="14"
              />
              <span class="hidden sm:inline">Portfolio</span>
            </BaseButton>

            <BaseButton
              variant="secondary"
              size="sm"
              :disabled="saveStatus === 'saving'"
              @click="requestResetToDefault"
            >
              <AppIcon
                name="arrow-counter-clockwise"
                :size="14"
              />
              <span class="hidden sm:inline">Reset</span>
            </BaseButton>

            <BaseButton
              variant="primary"
              size="sm"
              :disabled="saveStatus === 'saving' || !isDirty"
              @click="saveDraft"
            >
              <AppIcon
                name="floppy-disk"
                :active="isDirty || saveStatus === 'saved'"
                :size="14"
              />
              <span>{{ saveStatus === 'saving' ? 'Menyimpan...' : 'Simpan' }}</span>
            </BaseButton>

            <BaseButton
              variant="danger"
              size="sm"
              aria-label="Keluar"
              class="size-8 !px-0 md:hidden"
              @click="handleLogoutClick"
            >
              <AppIcon
                name="sign-out"
                :size="14"
              />
            </BaseButton>
          </div>
        </header>

        <!-- Content Area -->
        <div class="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
          <p class="text-xs text-ink-muted">
            {{ currentTabMeta.description }}
          </p>

          <div
            v-if="saveMessage"
            role="status"
            aria-live="polite"
            class="flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium"
            :class="
              saveStatus === 'error'
                ? 'border-danger/35 bg-danger/10 text-danger'
                : 'border-status/35 bg-status-soft text-status'
            "
          >
            <AppIcon
              :name="saveStatus === 'error' ? 'warning-circle' : 'check-circle'"
              :active="true"
              :size="16"
            />
            <span>{{ saveMessage }}</span>
          </div>

          <AdminProfileEditor
            v-if="activeTab === 'profile'"
            v-model:draft="draft"
            :cv-uploading="cvUploading"
            :cv-upload-error="cvUploadError"
            :cv-upload-success="cvUploadSuccess"
            @upload-cv="uploadAndAttachCv"
            @clear-cv="clearCvUrl"
          />

          <AdminPersonalEditor
            v-else-if="activeTab === 'personal'"
            :draft="draft"
            :media-uploading="mediaUploading"
            :media-upload-error="mediaUploadError"
            :media-upload-success="mediaUploadSuccess"
            @upload-portrait="uploadAndAttachPortrait"
            @clear-portrait="requestClearPortrait"
            @add-paragraph="addStoryParagraph"
            @remove-paragraph="removeStoryParagraph"
            @add-interest="addPersonalInterest"
            @remove-interest="removePersonalInterest"
            @upload-gallery-photo="uploadAndAddGalleryPhoto"
            @add-manual-gallery="addManualGalleryPhoto"
            @remove-gallery-photo="requestRemoveGalleryPhoto"
            @move-gallery-photo="moveGalleryPhoto"
          />

          <AdminProjectsEditor
            v-else-if="activeTab === 'projects'"
            :draft="draft"
            :selected-project-index="selectedProjectIndex"
            :media-uploading="mediaUploading"
            :media-upload-error="mediaUploadError"
            :media-upload-success="mediaUploadSuccess"
            @select-project="selectProject"
            @add-project="addProject"
            @remove-project="requestRemoveProject"
            @toggle-stack="toggleProjectStack"
            @add-metric="addProjectMetric"
            @remove-metric="removeProjectMetric"
            @init-media="initManualProjectMedia"
            @upload-media="uploadAndAttachProjectMedia"
            @clear-media="requestClearProjectMedia"
          />

          <AdminStackEditor
            v-else-if="activeTab === 'stack'"
            :draft="draft"
            @add-stack="addStackItem"
            @remove-stack="requestRemoveStackItem"
            @open-icon-picker="openIconPicker"
            @auto-suggest-icon="autoSuggestStackIcon"
          />

          <AdminExperienceEditor
            v-else-if="activeTab === 'experience'"
            :draft="draft"
            :media-uploading="mediaUploading"
            :media-upload-error="mediaUploadError"
            :media-upload-success="mediaUploadSuccess"
            @add-experience="addExperience"
            @remove-experience="requestRemoveExperience"
            @add-achievement="addAchievement"
            @remove-achievement="removeAchievement"
            @upload-photo="uploadAndAddExperiencePhoto"
            @add-manual-photo="addManualExperiencePhoto"
            @remove-photo="requestRemoveExperiencePhoto"
          />

          <AdminCraftEditor
            v-else-if="activeTab === 'craft'"
            :draft="draft"
            @add-principle="addPrinciple"
            @remove-principle="requestRemovePrinciple"
            @add-education="addEducation"
            @remove-education="requestRemoveEducation"
          />
        </div>
      </div>

      <IconPickerModal
        :open="iconPickerStackIndex !== null"
        :current-icon="iconPickerTarget?.icon ?? 'browsers'"
        :item-label="iconPickerTarget?.name ?? ''"
        :suggested-icon="iconPickerSuggestedIcon"
        @close="closeIconPicker"
        @select="selectStackIcon"
      />
    </div>
  </div>
</template>

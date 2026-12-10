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
  addPrinciple,
  requestRemovePrinciple,
  addEducation,
  requestRemoveEducation,
  cvUploading,
  cvUploadError,
  cvUploadSuccess,
  uploadAndAttachCv,
  clearCvUrl,
  saveDraft,
  requestResetToDefault,
} = useCmsEditor()

const ADMIN_TABS: readonly { id: AdminTabId, label: string, icon: AppIconName }[] = [
  { id: 'profile', label: 'Profil & Bio', icon: 'compass' },
  { id: 'projects', label: 'Studi Kasus', icon: 'folder-notch' },
  { id: 'stack', label: 'Tech Stack', icon: 'stack' },
  { id: 'experience', label: 'Pengalaman', icon: 'briefcase' },
  { id: 'craft', label: 'Prinsip & Edukasi', icon: 'graduation-cap' },
]

useSeoMeta({
  title: 'CMS Admin Workbench | Geroo Portfolio',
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
  <div class="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:px-8">
    <div
      v-if="checking"
      class="mx-auto max-w-md rounded-2xl border border-line bg-surface p-10 text-center font-mono text-xs text-ink-muted"
    >
      Memeriksa sesi Admin CMS...
    </div>

    <AdminLoginCard
      v-else-if="!authenticated"
      :password="passwordInput"
      :submitting="submitting"
      :error-message="authError"
      :is-dev-fallback="isDevFallback"
      @update:password="passwordInput = $event"
      @submit="handleLoginSubmit"
    />

    <div
      v-else
      class="space-y-6"
    >
      <header class="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
            <span>CMS Admin Workbench</span>
            <span
              v-if="isDirty"
              class="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent-ink"
            >
              Belum Disimpan
            </span>
            <span
              v-else
              class="rounded-full bg-status-soft px-2 py-0.5 text-[10px] font-semibold text-status"
            >
              Tersinkronisasi
            </span>
          </div>
          <h1 class="font-serif text-3xl text-ink">
            Kelola Konten Portfolio
          </h1>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:border-line-strong hover:text-ink"
          >
            <AppIcon
              name="globe"
              :size="15"
            />
            <span>Lihat Live Site</span>
          </NuxtLink>

          <button
            type="button"
            :disabled="saveStatus === 'saving'"
            class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-paper px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:border-line-strong hover:text-ink disabled:opacity-50 sm:min-h-0"
            @click="requestResetToDefault"
          >
            <AppIcon
              name="arrow-counter-clockwise"
              :size="15"
            />
            <span>Reset Default</span>
          </button>

          <button
            type="button"
            :disabled="saveStatus === 'saving' || !isDirty"
            class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0"
            @click="saveDraft"
          >
            <AppIcon
              name="floppy-disk"
              :active="isDirty || saveStatus === 'saved'"
              :size="15"
            />
            <span>{{ saveStatus === 'saving' ? 'Menyimpan...' : 'Simpan Perubahan' }}</span>
          </button>

          <button
            type="button"
            class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-surface-sunken px-3 py-2 text-xs font-medium text-ink-muted hover:text-accent sm:min-h-0"
            @click="handleLogoutClick"
          >
            <AppIcon
              name="sign-out"
              :size="15"
            />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      <div
        v-if="saveMessage"
        role="status"
        aria-live="polite"
        class="flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium sm:text-sm"
        :class="
          saveStatus === 'error'
            ? 'border-accent/40 bg-accent-soft text-accent-ink'
            : 'border-status/40 bg-status-soft text-status'
        "
      >
        <AppIcon
          :name="saveStatus === 'error' ? 'warning-circle' : 'check-circle'"
          :active="true"
          :size="17"
        />
        <span>{{ saveMessage }}</span>
      </div>

      <nav
        aria-label="Tab Editor CMS"
        class="flex flex-wrap items-center gap-2"
      >
        <button
          v-for="tab in ADMIN_TABS"
          :key="tab.id"
          type="button"
          class="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors"
          :class="
            activeTab === tab.id
              ? 'border-ink bg-ink text-surface'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          "
          @click="setTab(tab.id)"
        >
          <AppIcon
            :name="tab.icon"
            :active="activeTab === tab.id"
            :size="16"
            :class="activeTab === tab.id ? 'text-accent-soft' : 'text-ink-faint'"
          />
          <span>{{ tab.label }}</span>
        </button>
      </nav>

      <AdminProfileEditor
        v-if="activeTab === 'profile'"
        v-model:draft="draft"
        :cv-uploading="cvUploading"
        :cv-upload-error="cvUploadError"
        :cv-upload-success="cvUploadSuccess"
        @upload-cv="uploadAndAttachCv"
        @clear-cv="clearCvUrl"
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
        @add-experience="addExperience"
        @remove-experience="requestRemoveExperience"
        @add-achievement="addAchievement"
        @remove-achievement="removeAchievement"
      />

      <AdminCraftEditor
        v-else-if="activeTab === 'craft'"
        :draft="draft"
        @add-principle="addPrinciple"
        @remove-principle="requestRemovePrinciple"
        @add-education="addEducation"
        @remove-education="requestRemoveEducation"
      />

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

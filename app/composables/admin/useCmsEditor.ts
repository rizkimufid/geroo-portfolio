import type { AdminTabId, CmsSaveResponse } from '~~/shared/types/cms'
import type { AppIconName } from '~~/shared/types/icons'
import { DEFAULT_PERSONAL_ABOUT } from '~~/shared/data/portfolio'
import type {
  ArchitectureNode,
  EducationHighlight,
  EngineeringPrinciple,
  ExperienceItem,
  PersonalAboutContent,
  PersonalPhoto,
  PortfolioContentBundle,
  PortfolioProfile,
  ProjectCaseStudy,
  ProjectDecision,
  ProjectMedia,
  ProjectMetric,
  SocialLink,
  StackItem,
  StackLayerMeta,
} from '~~/shared/types/portfolio'

type Mutable<T> = { -readonly [K in keyof T]: T[K] }

export interface EditablePortfolioDraft {
  profile: Mutable<Omit<PortfolioProfile, 'socials'>> & {
    socials: Mutable<SocialLink>[]
  }
  personal: Mutable<Omit<PersonalAboutContent, 'storyParagraphs' | 'interests' | 'gallery'>> & {
    storyParagraphs: string[]
    interests: string[]
    gallery: Mutable<PersonalPhoto>[]
  }
  stackLayers: readonly StackLayerMeta[]
  stackItems: Mutable<StackItem>[]
  projects: (Mutable<
    Omit<ProjectCaseStudy, 'keyDecisions' | 'architecture' | 'stackIds' | 'metrics' | 'media'>
  > & {
    keyDecisions: Mutable<ProjectDecision>[]
    architecture: (Mutable<Omit<ArchitectureNode, 'tech'>> & { tech: string[] })[]
    stackIds: string[]
    metrics: Mutable<ProjectMetric>[]
    media?: Mutable<ProjectMedia>
  })[]
  experiences: (Mutable<Omit<ExperienceItem, 'achievements' | 'stackIds' | 'photos'>> & {
    achievements: string[]
    stackIds: string[]
    photos: Mutable<PersonalPhoto>[]
  })[]
  principles: Mutable<EngineeringPrinciple>[]
  education: Mutable<EducationHighlight>[]
  updatedAt: string
}

function cloneBundleToDraft(source: PortfolioContentBundle): EditablePortfolioDraft {
  const cloned = JSON.parse(JSON.stringify(source)) as EditablePortfolioDraft
  if (!cloned.personal) {
    cloned.personal = JSON.parse(JSON.stringify(DEFAULT_PERSONAL_ABOUT))
  }
  if (!Array.isArray(cloned.personal.storyParagraphs)) {
    cloned.personal.storyParagraphs = [...DEFAULT_PERSONAL_ABOUT.storyParagraphs]
  }
  if (!Array.isArray(cloned.personal.interests)) {
    cloned.personal.interests = []
  }
  if (!Array.isArray(cloned.personal.gallery)) {
    cloned.personal.gallery = []
  }
  for (const exp of cloned.experiences) {
    if (!Array.isArray(exp.photos)) {
      exp.photos = []
    }
  }
  return cloned
}

export function useCmsEditor() {
  const { bundle, applyContentBundle, refreshPortfolioContent } = usePortfolioData()
  const { confirm } = useConfirmDialog()
  const {
    uploading: mediaUploading,
    uploadError: mediaUploadError,
    uploadSuccess: mediaUploadSuccess,
    cvUploading,
    cvUploadError,
    cvUploadSuccess,
    uploadProjectMedia,
    uploadCvPdf,
    clearUploadFeedback,
    clearCvFeedback,
  } = useCmsMediaUpload()

  const activeTab = ref<AdminTabId>('profile')
  const selectedProjectIndex = ref<number>(0)
  const iconPickerStackIndex = ref<number | null>(null)
  const draft = ref<EditablePortfolioDraft>(cloneBundleToDraft(bundle.value))
  const baselineSnapshot = ref<string>(JSON.stringify(draft.value))
  const saveStatus = ref<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const saveMessage = ref<string>('')

  const isDirty = computed<boolean>(
    () => JSON.stringify(draft.value) !== baselineSnapshot.value,
  )

  const selectedProject = computed(
    () => draft.value.projects[selectedProjectIndex.value] ?? draft.value.projects[0],
  )

  const iconPickerTarget = computed(() =>
    iconPickerStackIndex.value !== null
      ? draft.value.stackItems[iconPickerStackIndex.value] ?? null
      : null,
  )

  const iconPickerSuggestedIcon = computed<AppIconName>(() => {
    const target = iconPickerTarget.value
    if (!target) {
      return 'browsers'
    }
    return inferStackIcon(target.name, target.layer)
  })

  function syncDraftFromBundle() {
    draft.value = cloneBundleToDraft(bundle.value)
    baselineSnapshot.value = JSON.stringify(draft.value)
    if (selectedProjectIndex.value >= draft.value.projects.length) {
      selectedProjectIndex.value = Math.max(0, draft.value.projects.length - 1)
    }
  }

  async function loadLatestIntoDraft() {
    await refreshPortfolioContent()
    syncDraftFromBundle()
  }

  function setTab(tab: AdminTabId) {
    activeTab.value = tab
  }

  function selectProject(index: number) {
    if (index >= 0 && index < draft.value.projects.length) {
      selectedProjectIndex.value = index
    }
  }

  function addProject() {
    const nextNum = draft.value.projects.length + 1
    const slug = `proyek-baru-${nextNum}`
    draft.value.projects.push({
      slug,
      indexLabel: String(nextNum).padStart(2, '0'),
      title: `Proyek Baru ${nextNum}`,
      tagline: 'Deskripsi singkat nilai utama produk yang dibangun.',
      category: 'Frontend · Web Product',
      year: String(new Date().getFullYear()),
      role: draft.value.profile.role,
      featured: false,
      problem: 'Jelaskan tantangan pengguna atau tim sebelum proyek ini dibuat.',
      solution: 'Jelaskan pendekatan UI, state, atau integrasi API yang diterapkan.',
      keyDecisions: [
        {
          title: 'Keputusan Desain / Teknis Utama',
          rationale: 'Alasan memilih pendekatan ini dibanding alternatif lain.',
        },
      ],
      architecture: [
        {
          id: `${slug}-ui`,
          layer: 'UI & State',
          icon: 'browsers',
          title: 'Antarmuka & State Interaktif',
          detail: 'Komponen responsif dan pengelolaan state berbasis composable.',
          latencyOrSla: 'Smooth 60fps',
          tech: ['Vue 3', 'Nuxt 4', 'TypeScript'],
        },
        {
          id: `${slug}-bff`,
          layer: 'BFF / API',
          icon: 'cpu',
          title: 'Integrasi API & Validasi',
          detail: 'Endpoint BFF ringan dengan validasi skema input.',
          latencyOrSla: 'Typed API',
          tech: ['Nitro API', 'REST'],
        },
      ],
      stackIds: ['nuxt-vue', 'typescript', 'tailwind-v4'],
      metrics: [
        { label: 'Dampak Utama', value: '100%', context: 'Ringkasan hasil terukur' },
      ],
    })
    selectedProjectIndex.value = draft.value.projects.length - 1
  }

  function removeProject(index: number) {
    if (draft.value.projects.length <= 1) {
      return
    }
    draft.value.projects.splice(index, 1)
    draft.value.projects.forEach((proj, idx) => {
      proj.indexLabel = String(idx + 1).padStart(2, '0')
    })
    if (selectedProjectIndex.value >= draft.value.projects.length) {
      selectedProjectIndex.value = draft.value.projects.length - 1
    }
  }

  function toggleProjectStack(projectIndex: number, stackId: string) {
    const target = draft.value.projects[projectIndex]
    if (!target) {
      return
    }
    const existingIdx = target.stackIds.indexOf(stackId)
    if (existingIdx >= 0) {
      target.stackIds.splice(existingIdx, 1)
    }
    else {
      target.stackIds.push(stackId)
    }
  }

  function addProjectMetric(projectIndex: number) {
    draft.value.projects[projectIndex]?.metrics.push({
      label: 'Metrik Baru',
      value: '+0%',
      context: 'Konteks pencapaian',
    })
  }

  function removeProjectMetric(projectIndex: number, metricIndex: number) {
    draft.value.projects[projectIndex]?.metrics.splice(metricIndex, 1)
  }

  function initManualProjectMedia(projectIndex: number) {
    const target = draft.value.projects[projectIndex]
    if (!target || target.media) {
      return
    }
    clearUploadFeedback()
    target.media = {
      type: 'video',
      src: '',
      alt: `Preview ${target.title}`,
      caption: '',
    }
  }

  async function uploadAndAttachProjectMedia(projectIndex: number, file: File) {
    const target = draft.value.projects[projectIndex]
    if (!target) {
      return
    }
    const uploaded = await uploadProjectMedia(file)
    if (!uploaded) {
      return
    }
    target.media = {
      type: uploaded.mediaType,
      src: uploaded.url,
      alt: target.media?.alt || `Preview ${target.title}`,
      caption: target.media?.caption ?? '',
      poster: target.media?.poster,
    }
  }

  async function requestClearProjectMedia(projectIndex: number) {
    const target = draft.value.projects[projectIndex]
    if (!target?.media) {
      return
    }
    const ok = await confirm({
      title: `Hapus media preview "${target.title}"?`,
      description: 'Tautan media preview akan dilepas dari proyek ini pada draf CMS.',
      confirmLabel: 'Ya, Hapus Media',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (ok) {
      target.media = undefined
      clearUploadFeedback()
    }
  }

  async function requestRemoveProject(index: number) {
    const target = draft.value.projects[index]
    if (!target || draft.value.projects.length <= 1) {
      return
    }
    const accepted = await confirm({
      title: `Hapus "${target.title}"?`,
      description: 'Studi kasus ini akan dihapus dari draf CMS. Anda tetap perlu menekan Simpan Perubahan untuk menerapkannya ke server.',
      confirmLabel: 'Ya, Hapus Proyek',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (accepted) {
      removeProject(index)
    }
  }

  function openIconPicker(index: number) {
    if (index >= 0 && index < draft.value.stackItems.length) {
      iconPickerStackIndex.value = index
    }
  }

  function closeIconPicker() {
    iconPickerStackIndex.value = null
  }

  function selectStackIcon(icon: AppIconName) {
    if (iconPickerStackIndex.value === null) {
      return
    }
    const target = draft.value.stackItems[iconPickerStackIndex.value]
    if (target) {
      target.icon = icon
    }
    iconPickerStackIndex.value = null
  }

  function autoSuggestStackIcon(index: number) {
    const target = draft.value.stackItems[index]
    if (!target) {
      return
    }
    target.icon = inferStackIcon(target.name, target.layer)
  }

  function addStackItem() {
    const idx = draft.value.stackItems.length + 1
    draft.value.stackItems.push({
      id: `tech-${idx}`,
      name: `Teknologi ${idx}`,
      layer: 'frontend',
      role: 'Peran utama teknologi ini dalam proyek Anda.',
      icon: 'browsers',
      highlight: false,
    })
  }

  function removeStackItem(index: number) {
    draft.value.stackItems.splice(index, 1)
  }

  async function requestRemoveStackItem(index: number) {
    const target = draft.value.stackItems[index]
    if (!target) {
      return
    }
    const accepted = await confirm({
      title: `Hapus stack "${target.name}"?`,
      description: 'Teknologi ini akan dihapus dari daftar Tech Stack di draf CMS.',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (accepted) {
      removeStackItem(index)
    }
  }

  function addExperience() {
    const idx = draft.value.experiences.length + 1
    draft.value.experiences.unshift({
      id: `exp-${Date.now()}-${idx}`,
      role: 'Frontend Engineer',
      company: 'Nama Perusahaan / Studio',
      period: `${new Date().getFullYear()} — Sekarang`,
      location: 'Padang / Remote',
      type: 'Full-time',
      summary: 'Ringkasan tanggung jawab utama Anda pada peran ini.',
      achievements: ['Pencapaian terukur pertama Anda.'],
      stackIds: ['vue-nuxt', 'typescript'],
      photos: [],
    })
  }

  function removeExperience(index: number) {
    draft.value.experiences.splice(index, 1)
  }

  async function requestRemoveExperience(index: number) {
    const target = draft.value.experiences[index]
    if (!target) {
      return
    }
    const accepted = await confirm({
      title: `Hapus pengalaman di ${target.company}?`,
      description: `Entri "${target.role} — ${target.company}" akan dihapus dari riwayat pengalaman.`,
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (accepted) {
      removeExperience(index)
    }
  }

  function addAchievement(expIndex: number) {
    draft.value.experiences[expIndex]?.achievements.push('')
  }

  function removeAchievement(expIndex: number, achIndex: number) {
    draft.value.experiences[expIndex]?.achievements.splice(achIndex, 1)
  }

  async function uploadAndAddExperiencePhoto(expIndex: number, file: File) {
    const target = draft.value.experiences[expIndex]
    if (!target || target.photos.length >= 12) {
      return
    }
    const uploaded = await uploadProjectMedia(file)
    if (!uploaded) {
      return
    }
    target.photos.push({
      id: `exp-photo-${Date.now().toString(36)}`,
      src: uploaded.url,
      alt: `Dokumentasi ${target.company}`,
      caption: '',
      tag: '',
    })
  }

  function addManualExperiencePhoto(expIndex: number) {
    const target = draft.value.experiences[expIndex]
    if (!target || target.photos.length >= 12) {
      return
    }
    target.photos.push({
      id: `exp-photo-${Date.now().toString(36)}`,
      src: '',
      alt: `Dokumentasi ${target.company}`,
      caption: '',
      tag: '',
    })
  }

  async function requestRemoveExperiencePhoto(expIndex: number, photoIndex: number) {
    const target = draft.value.experiences[expIndex]
    if (!target?.photos[photoIndex]) {
      return
    }
    const ok = await confirm({
      title: 'Hapus Foto Dokumentasi?',
      description: `Foto ini akan dilepas dari pengalaman "${target.company}" pada draf CMS.`,
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (ok) {
      target.photos.splice(photoIndex, 1)
    }
  }

  function addPrinciple() {
    const romanIndices = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const
    const idx = draft.value.principles.length
    draft.value.principles.push({
      index: romanIndices[idx] ?? String(idx + 1),
      icon: 'sparkle',
      title: `Prinsip Engineering ${idx + 1}`,
      description: 'Ringkasan standar kerja atau disiplin kode yang dijaga.',
    })
  }

  async function requestRemovePrinciple(index: number) {
    const target = draft.value.principles[index]
    if (!target || draft.value.principles.length <= 1) {
      return
    }
    const ok = await confirm({
      title: `Hapus prinsip "${target.title}"?`,
      description: 'Prinsip kerja ini akan dihapus dari draf CMS.',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (ok) {
      draft.value.principles.splice(index, 1)
      const romanIndices = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const
      draft.value.principles.forEach((p, idx) => {
        p.index = romanIndices[idx] ?? String(idx + 1)
      })
    }
  }

  function addEducation() {
    draft.value.education.push({
      degree: 'Pendidikan / Peran Kepemimpinan',
      institution: 'Nama Universitas / Organisasi',
      period: String(new Date().getFullYear()),
      detail: 'Deskripsi singkat fokus atau pencapaian utama.',
    })
  }

  async function requestRemoveEducation(index: number) {
    const target = draft.value.education[index]
    if (!target || draft.value.education.length <= 1) {
      return
    }
    const ok = await confirm({
      title: `Hapus "${target.degree}"?`,
      description: 'Entri pendidikan/organisasi ini akan dihapus dari draf CMS.',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (ok) {
      draft.value.education.splice(index, 1)
    }
  }

  async function uploadAndAttachCv(file: File) {
    const uploaded = await uploadCvPdf(file)
    if (uploaded) {
      draft.value.profile.cvUrl = uploaded.url
    }
  }

  function clearCvUrl() {
    draft.value.profile.cvUrl = undefined
    clearCvFeedback()
  }

  async function uploadAndAttachPortrait(file: File) {
    const uploaded = await uploadProjectMedia(file)
    if (!uploaded) {
      return
    }
    draft.value.personal.portraitUrl = uploaded.url
    if (!draft.value.personal.portraitAlt) {
      draft.value.personal.portraitAlt = `Foto ${draft.value.profile.name}`
    }
  }

  async function requestClearPortrait() {
    if (!draft.value.personal.portraitUrl) {
      return
    }
    const ok = await confirm({
      title: 'Lepas Foto Portrait?',
      description: 'Tautan foto portrait akan dilepas dari halaman /about pada draf CMS.',
      confirmLabel: 'Ya, Lepas Foto',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (ok) {
      draft.value.personal.portraitUrl = undefined
      clearUploadFeedback()
    }
  }

  function addStoryParagraph() {
    draft.value.personal.storyParagraphs.push('')
  }

  function removeStoryParagraph(index: number) {
    draft.value.personal.storyParagraphs.splice(index, 1)
  }

  function addPersonalInterest(raw: string) {
    const cleaned = raw.trim()
    if (!cleaned || draft.value.personal.interests.includes(cleaned)) {
      return
    }
    draft.value.personal.interests.push(cleaned)
  }

  function removePersonalInterest(index: number) {
    draft.value.personal.interests.splice(index, 1)
  }

  async function uploadAndAddGalleryPhoto(file: File) {
    const uploaded = await uploadProjectMedia(file)
    if (!uploaded) {
      return
    }
    draft.value.personal.gallery.push({
      id: `photo-${Date.now().toString(36)}`,
      src: uploaded.url,
      alt: `Foto ${draft.value.profile.name} ${draft.value.personal.gallery.length + 1}`,
      caption: '',
      tag: '',
    })
  }

  function addManualGalleryPhoto() {
    draft.value.personal.gallery.push({
      id: `photo-${Date.now().toString(36)}`,
      src: '',
      alt: `Foto personal ${draft.value.personal.gallery.length + 1}`,
      caption: '',
      tag: '',
    })
  }

  async function requestRemoveGalleryPhoto(index: number) {
    const target = draft.value.personal.gallery[index]
    if (!target) {
      return
    }
    const ok = await confirm({
      title: 'Hapus Foto dari Galeri?',
      description: 'Foto ini akan dihapus dari draf galeri halaman /about.',
      confirmLabel: 'Ya, Hapus',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'trash',
    })
    if (ok) {
      draft.value.personal.gallery.splice(index, 1)
    }
  }

  function moveGalleryPhoto(index: number, direction: -1 | 1) {
    const list = draft.value.personal.gallery
    const nextIndex = index + direction
    if (nextIndex < 0 || nextIndex >= list.length) {
      return
    }
    const current = list[index]
    const target = list[nextIndex]
    if (!current || !target) {
      return
    }
    list[index] = target
    list[nextIndex] = current
  }

  async function saveDraft() {
    saveStatus.value = 'saving'
    saveMessage.value = ''

    try {
      const response = await $fetch<CmsSaveResponse>('/api/cms/portfolio', {
        method: 'PUT',
        body: draft.value,
      })

      if (response.data) {
        applyContentBundle(response.data)
        syncDraftFromBundle()
      }

      saveStatus.value = 'saved'
      saveMessage.value = response.message
      return true
    }
    catch (err: unknown) {
      saveStatus.value = 'error'
      const fetchErr = err as { data?: { statusMessage?: string, message?: string } }
      saveMessage.value
        = fetchErr?.data?.statusMessage
          ?? fetchErr?.data?.message
          ?? 'Gagal menyimpan perubahan CMS.'
      return false
    }
  }

  async function resetToDefault() {
    saveStatus.value = 'saving'
    saveMessage.value = ''

    try {
      const response = await $fetch<CmsSaveResponse>('/api/cms/reset', {
        method: 'POST',
      })
      if (response.data) {
        applyContentBundle(response.data)
        syncDraftFromBundle()
      }
      saveStatus.value = 'saved'
      saveMessage.value = response.message
      return true
    }
    catch (err: unknown) {
      saveStatus.value = 'error'
      const fetchErr = err as { data?: { statusMessage?: string, message?: string } }
      saveMessage.value = fetchErr?.data?.statusMessage ?? 'Gagal mereset konten.'
      return false
    }
  }

  async function requestResetToDefault() {
    const accepted = await confirm({
      title: 'Reset Semua Konten ke Data Awal?',
      description: 'Seluruh perubahan profil, studi kasus, tech stack, dan pengalaman yang tersimpan di server/data/portfolio.json akan dikembalikan ke data awal CV Rizki Mufid. Aksi ini tidak dapat dibatalkan.',
      confirmLabel: 'Ya, Reset ke Default',
      cancelLabel: 'Batal',
      tone: 'danger',
      icon: 'arrow-counter-clockwise',
    })

    if (!accepted) {
      return false
    }

    return await resetToDefault()
  }

  return {
    activeTab: readonly(activeTab),
    selectedProjectIndex: readonly(selectedProjectIndex),
    selectedProject,
    iconPickerStackIndex: readonly(iconPickerStackIndex),
    iconPickerTarget,
    iconPickerSuggestedIcon,
    draft,
    isDirty,
    saveStatus: readonly(saveStatus),
    saveMessage: readonly(saveMessage),
    setTab,
    selectProject,
    loadLatestIntoDraft,
    syncDraftFromBundle,
    addProject,
    removeProject,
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
    removeStackItem,
    requestRemoveStackItem,
    addExperience,
    removeExperience,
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
    resetToDefault,
    requestResetToDefault,
  }
}

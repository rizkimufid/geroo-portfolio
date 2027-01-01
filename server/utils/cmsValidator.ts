import { APP_ICON_NAMES, type AppIconName } from '~~/shared/types/icons'
import type {
  ArchitectureLayerType,
  ArchitectureNode,
  EducationHighlight,
  EngineeringPrinciple,
  ExperienceItem,
  PersonalAboutContent,
  PersonalPhoto,
  PortfolioContentBundle,
  ProjectCaseStudy,
  ProjectMedia,
  ProjectMediaType,
  StackItem,
  StackLayer,
} from '~~/shared/types/portfolio'
import {
  DEFAULT_EDUCATION_HIGHLIGHTS,
  DEFAULT_PERSONAL_ABOUT,
  DEFAULT_STACK_LAYERS,
} from '~~/shared/data/portfolio'
import { sanitizePlainText } from './contactValidator'

const VALID_ICONS = new Set<string>(APP_ICON_NAMES)
const VALID_STACK_LAYERS = new Set<StackLayer>(['frontend', 'backend', 'infra'])
const VALID_ARCH_LAYERS = new Set<ArchitectureLayerType>([
  'UI & State',
  'Design System',
  'BFF / API',
  'Data & Deploy',
])

function ensureIcon(raw: unknown, fallback: AppIconName): AppIconName {
  return typeof raw === 'string' && VALID_ICONS.has(raw) ? (raw as AppIconName) : fallback
}

function cleanStr(raw: unknown, maxLength = 500): string {
  if (typeof raw !== 'string') {
    return ''
  }
  return sanitizePlainText(raw).slice(0, maxLength)
}

function cleanSlug(raw: unknown, fallback: string): string {
  const cleaned = cleanStr(raw, 80)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return cleaned || fallback
}

const VALID_MEDIA_TYPES = new Set<ProjectMediaType>(['video', 'gif', 'image'])

function cleanUrl(raw: unknown): string | undefined {
  const value = cleanStr(raw, 300)
  if (!value) {
    return undefined
  }
  if (
    value.startsWith('https://')
    || value.startsWith('http://')
    || value.startsWith('mailto:')
    || value.startsWith('/api/cms/media/')
    || value.startsWith('/')
  ) {
    return value
  }
  return undefined
}

function cleanProjectMedia(raw: unknown, fallbackAlt: string): ProjectMedia | undefined {
  if (!raw || typeof raw !== 'object') {
    return undefined
  }
  const record = raw as Record<string, unknown>
  const src = cleanUrl(record.src)
  if (!src) {
    return undefined
  }
  const type: ProjectMediaType = VALID_MEDIA_TYPES.has(record.type as ProjectMediaType)
    ? (record.type as ProjectMediaType)
    : 'image'

  return {
    type,
    src,
    poster: cleanUrl(record.poster),
    alt: cleanStr(record.alt, 140) || fallbackAlt,
    caption: cleanStr(record.caption, 180) || undefined,
  }
}

function cleanPhotoList(
  raw: unknown,
  maxItems: number,
  fallbackPrefix: string,
): PersonalPhoto[] {
  if (!Array.isArray(raw)) {
    return []
  }
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => {
      const src = cleanUrl(item.src)
      if (!src) {
        return null
      }
      const photo: PersonalPhoto = {
        id: cleanSlug(item.id, `photo-${idx + 1}`),
        src,
        alt: cleanStr(item.alt, 140) || `${fallbackPrefix} ${idx + 1}`,
        caption: cleanStr(item.caption, 180) || undefined,
        tag: cleanStr(item.tag, 40) || undefined,
      }
      return photo
    })
    .filter((item): item is PersonalPhoto => item !== null)
    .slice(0, maxItems)
}

function cleanPersonalAbout(raw: unknown): PersonalAboutContent {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_PERSONAL_ABOUT)
  }
  const record = raw as Record<string, unknown>

  const storyParagraphs = Array.isArray(record.storyParagraphs)
    ? record.storyParagraphs
        .map(item => cleanStr(item, 800))
        .filter(Boolean)
        .slice(0, 8)
    : [...DEFAULT_PERSONAL_ABOUT.storyParagraphs]

  const interests = Array.isArray(record.interests)
    ? record.interests
        .map(item => cleanStr(item, 50))
        .filter(Boolean)
        .slice(0, 12)
    : []

  return {
    headline: cleanStr(record.headline, 120) || DEFAULT_PERSONAL_ABOUT.headline,
    intro: cleanStr(record.intro, 320) || DEFAULT_PERSONAL_ABOUT.intro,
    storyParagraphs,
    portraitUrl: cleanUrl(record.portraitUrl),
    portraitAlt: cleanStr(record.portraitAlt, 140) || undefined,
    portraitCaption: cleanStr(record.portraitCaption, 180) || undefined,
    interests,
    gallery: cleanPhotoList(record.gallery, 30, 'Foto personal'),
  }
}

export function validateAndSanitizePortfolioBundle(input: unknown): {
  valid: boolean
  error?: string
  sanitized?: PortfolioContentBundle
} {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: 'Payload CMS harus berupa objek JSON yang valid.' }
  }

  const root = input as Record<string, unknown>
  const rawProfile = root.profile as Record<string, unknown> | undefined

  if (!rawProfile || typeof rawProfile !== 'object') {
    return { valid: false, error: 'Data profil wajib disertakan.' }
  }

  const profileName = cleanStr(rawProfile.name, 80)
  const profileRole = cleanStr(rawProfile.role, 100)
  const profileEmail = cleanStr(rawProfile.email, 120)

  if (profileName.length < 2 || profileRole.length < 3 || !profileEmail.includes('@')) {
    return {
      valid: false,
      error: 'Nama profil, role, dan email valid wajib diisi.',
    }
  }

  const rawSocials = Array.isArray(rawProfile.socials) ? rawProfile.socials : []
  const socials = rawSocials
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => ({
      id: cleanSlug(item.id, `social-${idx + 1}`),
      label: cleanStr(item.label, 40) || 'Link',
      handle: cleanStr(item.handle, 60) || '',
      href: cleanUrl(item.href) ?? 'https://github.com',
      icon: ensureIcon(item.icon, 'globe'),
    }))

  const rawStackItems = Array.isArray(root.stackItems) ? root.stackItems : []
  const stackItems: StackItem[] = rawStackItems
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => {
      const layer: StackLayer = VALID_STACK_LAYERS.has(item.layer as StackLayer)
        ? (item.layer as StackLayer)
        : 'frontend'
      return {
        id: cleanSlug(item.id, `stack-${idx + 1}`),
        name: cleanStr(item.name, 60) || `Stack ${idx + 1}`,
        layer,
        role: cleanStr(item.role, 220),
        icon: ensureIcon(item.icon, 'browsers'),
        highlight: Boolean(item.highlight),
      }
    })

  const rawProjects = Array.isArray(root.projects) ? root.projects : []
  if (rawProjects.length === 0) {
    return { valid: false, error: 'Minimal harus ada 1 studi kasus di portfolio.' }
  }

  const seenSlugs = new Set<string>()
  const projects: ProjectCaseStudy[] = rawProjects
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => {
      let slug = cleanSlug(item.slug, `project-${idx + 1}`)
      if (seenSlugs.has(slug)) {
        slug = `${slug}-${idx + 1}`
      }
      seenSlugs.add(slug)

      const rawArch = Array.isArray(item.architecture) ? item.architecture : []
      const architecture: ArchitectureNode[] = rawArch
        .filter((node): node is Record<string, unknown> => Boolean(node && typeof node === 'object'))
        .map((node, nIdx) => {
          const archLayer: ArchitectureLayerType = VALID_ARCH_LAYERS.has(
            node.layer as ArchitectureLayerType,
          )
            ? (node.layer as ArchitectureLayerType)
            : 'UI & State'
          return {
            id: cleanSlug(node.id, `${slug}-node-${nIdx + 1}`),
            layer: archLayer,
            icon: ensureIcon(node.icon, 'browsers'),
            title: cleanStr(node.title, 90) || `Layer ${nIdx + 1}`,
            detail: cleanStr(node.detail, 320),
            latencyOrSla: cleanStr(node.latencyOrSla, 60) || 'Optimized',
            tech: Array.isArray(node.tech)
              ? node.tech.map(t => cleanStr(t, 40)).filter(Boolean)
              : [],
          }
        })

      const rawMetrics = Array.isArray(item.metrics) ? item.metrics : []
      const metrics = rawMetrics
        .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
        .map(m => ({
          label: cleanStr(m.label, 50) || 'Metrik',
          value: cleanStr(m.value, 30) || '-',
          context: cleanStr(m.context, 120),
        }))

      const rawDecisions = Array.isArray(item.keyDecisions) ? item.keyDecisions : []
      const keyDecisions = rawDecisions
        .filter((d): d is Record<string, unknown> => Boolean(d && typeof d === 'object'))
        .map(d => ({
          title: cleanStr(d.title, 100) || 'Keputusan Teknis',
          rationale: cleanStr(d.rationale, 360),
        }))

      const title = cleanStr(item.title, 90) || `Proyek ${idx + 1}`

      return {
        slug,
        indexLabel: String(idx + 1).padStart(2, '0'),
        title,
        tagline: cleanStr(item.tagline, 200),
        category: cleanStr(item.category, 80) || 'Web Product',
        year: cleanStr(item.year, 12) || String(new Date().getFullYear()),
        role: cleanStr(item.role, 80) || profileRole,
        featured: Boolean(item.featured),
        problem: cleanStr(item.problem, 600),
        solution: cleanStr(item.solution, 600),
        keyDecisions,
        architecture,
        stackIds: Array.isArray(item.stackIds)
          ? item.stackIds.map(s => cleanSlug(s, '')).filter(Boolean)
          : [],
        metrics,
        media: cleanProjectMedia(item.media, `Preview ${title}`),
        liveUrl: cleanUrl(item.liveUrl),
        repoUrl: cleanUrl(item.repoUrl),
      }
    })

  const rawExperiences = Array.isArray(root.experiences) ? root.experiences : []
  const experiences: ExperienceItem[] = rawExperiences
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => ({
      id: cleanSlug(item.id, `exp-${idx + 1}`),
      role: cleanStr(item.role, 90) || 'Engineer',
      company: cleanStr(item.company, 90) || 'Company',
      period: cleanStr(item.period, 40) || 'Sekarang',
      location: cleanStr(item.location, 60) || 'Indonesia',
      type: cleanStr(item.type, 40) || 'Full-time',
      summary: cleanStr(item.summary, 400),
      achievements: Array.isArray(item.achievements)
        ? item.achievements.map(a => cleanStr(a, 280)).filter(Boolean)
        : [],
      stackIds: Array.isArray(item.stackIds)
        ? item.stackIds.map(s => cleanSlug(s, '')).filter(Boolean)
        : [],
      photos: cleanPhotoList(item.photos, 12, 'Dokumentasi pengalaman'),
    }))

  const rawPrinciples = Array.isArray(root.principles) ? root.principles : []
  const romanIndices = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const
  const principles: EngineeringPrinciple[] = rawPrinciples
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item, idx) => ({
      index: romanIndices[idx] ?? String(idx + 1),
      icon: ensureIcon(item.icon, 'sparkle'),
      title: cleanStr(item.title, 100) || `Prinsip ${idx + 1}`,
      description: cleanStr(item.description, 320),
    }))

  const rawEducation = Array.isArray(root.education) ? root.education : null
  const education: readonly EducationHighlight[] = rawEducation
    ? rawEducation
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .map(item => ({
          degree: cleanStr(item.degree, 120) || 'Pendidikan / Peran',
          institution: cleanStr(item.institution, 120) || 'Institusi',
          period: cleanStr(item.period, 40) || '2024',
          detail: cleanStr(item.detail, 260),
        }))
    : structuredClone(DEFAULT_EDUCATION_HIGHLIGHTS)

  const sanitized: PortfolioContentBundle = {
    profile: {
      handle: cleanSlug(rawProfile.handle, 'geroo'),
      monogram: cleanStr(rawProfile.monogram, 6) || `${profileName.charAt(0).toUpperCase()}.`,
      name: profileName,
      role: profileRole,
      headlineLead: cleanStr(rawProfile.headlineLead, 80),
      headlineItalic: cleanStr(rawProfile.headlineItalic, 80),
      headlineTail: cleanStr(rawProfile.headlineTail, 120),
      summary: cleanStr(rawProfile.summary, 500),
      currentFocus: cleanStr(rawProfile.currentFocus, 240),
      location: cleanStr(rawProfile.location, 80),
      timezone: cleanStr(rawProfile.timezone, 50) || 'Asia/Jakarta',
      availableForWork: Boolean(rawProfile.availableForWork),
      availabilityNote: cleanStr(rawProfile.availabilityNote, 180),
      responseTime: cleanStr(rawProfile.responseTime, 80),
      email: profileEmail,
      cvUrl: cleanUrl(rawProfile.cvUrl),
      socials,
    },
    stackLayers: DEFAULT_STACK_LAYERS,
    personal: cleanPersonalAbout(root.personal),
    stackItems,
    projects,
    experiences,
    principles,
    education,
    updatedAt: new Date().toISOString(),
  }

  return {
    valid: true,
    sanitized,
  }
}

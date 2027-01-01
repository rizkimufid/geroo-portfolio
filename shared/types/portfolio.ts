import type { AppIconName } from './icons'

export type StackLayer = 'frontend' | 'backend' | 'infra'

export type SectionId = 'hero' | 'how-i-build' | 'projects' | 'experience' | 'about' | 'articles' | 'playground' | 'contact'

export interface NavSectionItem {
  readonly id: SectionId
  readonly label: string
  readonly href: string
  readonly icon: AppIconName
}

export interface StackLayerMeta {
  readonly id: 'all' | StackLayer
  readonly label: string
  readonly shortLabel: string
  readonly description: string
  readonly icon: AppIconName
}

export interface StackItem {
  readonly id: string
  readonly name: string
  readonly layer: StackLayer
  readonly role: string
  readonly icon: AppIconName
  readonly highlight?: boolean
}

export type ArchitectureLayerType = 'UI & State' | 'Design System' | 'BFF / API' | 'Data & Deploy'

export interface ArchitectureNode {
  readonly id: string
  readonly layer: ArchitectureLayerType
  readonly icon: AppIconName
  readonly title: string
  readonly detail: string
  readonly latencyOrSla: string
  readonly tech: readonly string[]
}

export interface ProjectMetric {
  readonly label: string
  readonly value: string
  readonly context: string
}

export interface ProjectDecision {
  readonly title: string
  readonly rationale: string
}

export type ProjectMediaType = 'video' | 'gif' | 'image'

export interface ProjectMedia {
  readonly type: ProjectMediaType
  readonly src: string
  readonly poster?: string
  readonly alt: string
  readonly caption?: string
}

export interface ProjectCaseStudy {
  readonly slug: string
  readonly indexLabel: string
  readonly title: string
  readonly tagline: string
  readonly category: string
  readonly year: string
  readonly role: string
  readonly featured: boolean
  readonly problem: string
  readonly solution: string
  readonly keyDecisions: readonly ProjectDecision[]
  readonly architecture: readonly ArchitectureNode[]
  readonly stackIds: readonly string[]
  readonly metrics: readonly ProjectMetric[]
  readonly media?: ProjectMedia
  readonly liveUrl?: string
  readonly repoUrl?: string
}

export interface ExperienceItem {
  readonly id: string
  readonly role: string
  readonly company: string
  readonly period: string
  readonly location: string
  readonly type: string
  readonly summary: string
  readonly achievements: readonly string[]
  readonly stackIds: readonly string[]
  readonly photos?: readonly PersonalPhoto[]
}

export interface EngineeringPrinciple {
  readonly index: string
  readonly icon: AppIconName
  readonly title: string
  readonly description: string
}

export interface EducationHighlight {
  readonly degree: string
  readonly institution: string
  readonly period: string
  readonly detail: string
}

export interface SocialLink {
  readonly id: string
  readonly label: string
  readonly handle: string
  readonly href: string
  readonly icon: AppIconName
}

export interface PortfolioProfile {
  readonly handle: string
  readonly monogram: string
  readonly name: string
  readonly role: string
  readonly headlineLead: string
  readonly headlineItalic: string
  readonly headlineTail: string
  readonly summary: string
  readonly currentFocus: string
  readonly location: string
  readonly timezone: string
  readonly availableForWork: boolean
  readonly availabilityNote: string
  readonly responseTime: string
  readonly email: string
  readonly cvUrl?: string
  readonly socials: readonly SocialLink[]
}

export interface PersonalPhoto {
  readonly id: string
  readonly src: string
  readonly alt: string
  readonly caption?: string
  readonly tag?: string
}

export interface PersonalAboutContent {
  readonly headline: string
  readonly intro: string
  readonly storyParagraphs: readonly string[]
  readonly portraitUrl?: string
  readonly portraitAlt?: string
  readonly portraitCaption?: string
  readonly interests: readonly string[]
  readonly gallery: readonly PersonalPhoto[]
}

export interface PortfolioContentBundle {
  readonly profile: PortfolioProfile
  readonly personal?: PersonalAboutContent
  readonly stackLayers: readonly StackLayerMeta[]
  readonly stackItems: readonly StackItem[]
  readonly projects: readonly ProjectCaseStudy[]
  readonly experiences: readonly ExperienceItem[]
  readonly principles: readonly EngineeringPrinciple[]
  readonly education: readonly EducationHighlight[]
  readonly updatedAt: string
}

import type { PortfolioContentBundle } from './portfolio'

export type AdminTabId = 'profile' | 'personal' | 'projects' | 'stack' | 'experience' | 'craft'

export interface AdminLoginPayload {
  password: string
}

export interface AdminSessionResponse {
  authenticated: boolean
  isDevFallback?: boolean
}

export interface CmsSaveResponse {
  ok: boolean
  message: string
  data?: PortfolioContentBundle
}

export interface CmsMediaUploadResponse {
  ok: boolean
  url: string
  filename: string
  mediaType: 'video' | 'gif' | 'image'
  message: string
}

export interface CmsCvUploadResponse {
  ok: boolean
  url: string
  filename: string
  message: string
}

import type { AppIconName } from '~~/shared/types/icons'
import type { StackLayer } from '~~/shared/types/portfolio'

export interface StackIconOption {
  readonly id: AppIconName
  readonly label: string
}

export const CURATED_STACK_ICONS: readonly StackIconOption[] = [
  { id: 'browsers', label: 'Web / UI' },
  { id: 'layout', label: 'Layout / CSS' },
  { id: 'code', label: 'Code / Lang' },
  { id: 'package', label: 'NPM / Package' },
  { id: 'sparkle', label: 'Design / Craft' },
  { id: 'sliders-horizontal', label: 'Tokens / Config' },
  { id: 'lightning', label: 'Runtime / Fast' },
  { id: 'cpu', label: 'API / Server' },
  { id: 'database', label: 'Database' },
  { id: 'hard-drives', label: 'Storage / REST' },
  { id: 'git-branch', label: 'Git / CI-CD' },
  { id: 'cloud-check', label: 'Cloud / Deploy' },
  { id: 'shield-check', label: 'Type / Security' },
  { id: 'seal-check', label: 'QA / Testing' },
  { id: 'terminal-window', label: 'CLI / Linux' },
  { id: 'globe', label: 'Web / SSR' },
  { id: 'stack', label: 'Architecture' },
  { id: 'book-open-text', label: 'Docs / VitePress' },
] as const

const KEYWORD_ICON_RULES: readonly { pattern: RegExp, icon: AppIconName }[] = [
  { pattern: /\bgis\b|geospatial|leaflet|mapbox|three|webgl|\b3d\b|wellbore|\bmap\b/i, icon: 'globe' },
  { pattern: /postgres|mysql|mongo|sqlite|supabase|prisma|sql|\bdb\b/i, icon: 'database' },
  { pattern: /\bgit\b|gitlab|github|ci\/cd|actions/i, icon: 'git-branch' },
  { pattern: /elysia|\bbun\b|\bvite\b|motion|\bux\b|fast|edge/i, icon: 'lightning' },
  { pattern: /tailwind|panda|bootstrap|\bcss\b|chakra|shadcn|figma|ui kit|layout/i, icon: 'layout' },
  { pattern: /\bnpm\b|package|schema|dynamic|form|builder/i, icon: 'package' },
  { pattern: /typescript|javascript|\bphp\b|python|\bcode\b/i, icon: 'code' },
  { pattern: /\bvue\b|\bnuxt\b|\breact\b|\bnext\b|angular|flutter|\bhtml\b/i, icon: 'browsers' },
  { pattern: /nitro|\bnode\b|express|\bapi\b|server|backend/i, icon: 'cpu' },
  { pattern: /\brest\b|axios|redux|state|redis/i, icon: 'hard-drives' },
  { pattern: /docker|deploy|cloud|vercel|\bvps\b/i, icon: 'cloud-check' },
  { pattern: /linux|\bcli\b|terminal|bash/i, icon: 'terminal-window' },
  { pattern: /vitest|jest|sonar|\bqa\b|\btest\b/i, icon: 'seal-check' },
  { pattern: /vitepress|docs|markdown/i, icon: 'book-open-text' },
  { pattern: /design|a11y|akses/i, icon: 'sparkle' },
]

export function inferStackIcon(name: string, layer: StackLayer): AppIconName {
  const normalized = name.trim()
  for (const rule of KEYWORD_ICON_RULES) {
    if (rule.pattern.test(normalized)) {
      return rule.icon
    }
  }

  if (layer === 'backend') {
    return 'database'
  }
  if (layer === 'infra') {
    return 'cloud-check'
  }
  return 'browsers'
}

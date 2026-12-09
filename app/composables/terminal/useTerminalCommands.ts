import {
  DEFAULT_PORTFOLIO_PROFILE,
  DEFAULT_PROJECT_CASE_STUDIES,
  DEFAULT_STACK_ITEMS,
} from '~~/shared/data/portfolio'
import type { PortfolioProfile, ProjectCaseStudy, StackItem } from '~~/shared/types/portfolio'
import type {
  TerminalActionHandlers,
  TerminalExecutionOutput,
  TerminalQuickCommand,
} from '~~/shared/types/workbench'

export interface TerminalDataContext {
  readonly profile: PortfolioProfile
  readonly projects: readonly ProjectCaseStudy[]
  readonly stackItems: readonly StackItem[]
}

const DEFAULT_TERMINAL_CONTEXT: TerminalDataContext = {
  profile: DEFAULT_PORTFOLIO_PROFILE,
  projects: DEFAULT_PROJECT_CASE_STUDIES,
  stackItems: DEFAULT_STACK_ITEMS,
}

export const TERMINAL_COMMAND_NAMES = [
  'help',
  'whoami',
  'projects',
  'inspect',
  'goto',
  'stack',
  'filter',
  'contact',
  'copy-email',
  'theme',
  'lang',
  'ping',
  'clear',
] as const

export const TERMINAL_QUICK_COMMANDS: readonly TerminalQuickCommand[] = [
  { id: 'whoami', command: 'whoami', label: 'whoami', icon: 'compass' },
  { id: 'projects', command: 'projects', label: 'projects', icon: 'folder-notch' },
  { id: 'stack', command: 'stack', label: 'stack', icon: 'stack' },
  { id: 'help', command: 'help', label: 'help', icon: 'terminal-window' },
] as const

export function autocompleteTerminalInput(
  rawPartial: string,
  context: TerminalDataContext = DEFAULT_TERMINAL_CONTEXT,
): string {
  const trimmedStart = rawPartial.trimStart()
  if (!trimmedStart) {
    return rawPartial
  }

  const parts = trimmedStart.split(/\s+/)
  if (parts.length === 1 && !rawPartial.endsWith(' ')) {
    const token = parts[0]!.toLowerCase()
    const match = TERMINAL_COMMAND_NAMES.find(cmd => cmd.startsWith(token))
    return match ?? rawPartial
  }

  const command = parts[0]!.toLowerCase()
  const argToken = (parts[1] ?? '').toLowerCase()

  if (command === 'inspect' || command === 'goto') {
    const slugMatch = context.projects.find(project =>
      project.slug.toLowerCase().startsWith(argToken),
    )
    if (slugMatch) {
      return `${command} ${slugMatch.slug}`
    }
  }

  if (command === 'stack') {
    const layers = ['frontend', 'backend', 'infra'] as const
    const layerMatch = layers.find(layer => layer.startsWith(argToken))
    if (layerMatch) {
      return `stack ${layerMatch}`
    }
  }

  if (command === 'filter') {
    const candidates = [
      'clear',
      'frontend',
      'backend',
      'infra',
      ...context.stackItems.map(item => item.id),
    ]
    const filterMatch = candidates.find(candidate => candidate.startsWith(argToken))
    if (filterMatch) {
      return `filter ${filterMatch}`
    }
  }

  if (command === 'theme') {
    const modes = ['light', 'dark', 'system'] as const
    const modeMatch = modes.find(mode => mode.startsWith(argToken))
    if (modeMatch) {
      return `theme ${modeMatch}`
    }
  }

  if (command === 'lang') {
    const langs = ['id', 'en'] as const
    const langMatch = langs.find(lang => lang.startsWith(argToken))
    if (langMatch) {
      return `lang ${langMatch}`
    }
  }

  return rawPartial
}

export async function executeTerminalInput(
  rawInput: string,
  handlers: TerminalActionHandlers,
  context: TerminalDataContext = DEFAULT_TERMINAL_CONTEXT,
): Promise<TerminalExecutionOutput> {
  const trimmed = rawInput.trim()
  if (!trimmed) {
    return { lines: [] }
  }

  const [rawCmd = '', ...restArgs] = trimmed.split(/\s+/)
  const command = rawCmd.toLowerCase()
  const argString = restArgs.join(' ').trim()

  switch (command) {
    case 'clear':
      return {
        clear: true,
        lines: [
          {
            tone: 'system',
            text: 'Sesi terminal dibersihkan. Ketik "help" untuk daftar perintah.',
          },
        ],
      }

    case 'help':
      return {
        lines: [
          { tone: 'accent', text: 'Perintah Workbench Tersedia:' },
          { tone: 'output', text: '  whoami             Ringkasan profil & fokus produk' },
          { tone: 'output', text: '  projects           Daftar studi kasus beserta slug' },
          { tone: 'output', text: '  inspect <slug>     Buka halaman detail studi kasus' },
          { tone: 'output', text: '  goto <slug>        Alias untuk membuka studi kasus' },
          { tone: 'output', text: '  stack [layer]      Tampilkan stack (frontend/backend/infra)' },
          { tone: 'output', text: '  filter <tech|clear> Saring proyek berdasarkan teknologi' },
          { tone: 'output', text: '  contact            Tampilkan kanal komunikasi & lompat ke form' },
          { tone: 'output', text: '  copy-email         Salin alamat email langsung ke clipboard' },
          { tone: 'output', text: '  theme [mode]       Ganti tema tampilan (light/dark/system)' },
          { tone: 'output', text: '  lang [id|en]       Ganti bahasa antarmuka (id/en)' },
          { tone: 'output', text: '  ping               Cek responsivitas runtime workbench' },
          { tone: 'output', text: '  clear              Bersihkan layar terminal' },
        ],
      }

    case 'whoami':
      return {
        lines: [
          {
            tone: 'accent',
            text: `${context.profile.name} — ${context.profile.role} (${context.profile.location})`,
          },
          { tone: 'output', text: context.profile.summary },
          { tone: 'system', text: `Fokus: ${context.profile.currentFocus}` },
        ],
      }

    case 'projects':
      return {
        lines: [
          { tone: 'accent', text: `Studi Kasus Terpublikasi (${context.projects.length}):` },
          ...context.projects.map(project => ({
            tone: 'output' as const,
            text: `  [${project.indexLabel}] ${project.slug.padEnd(25, ' ')} — ${project.title}`,
          })),
          {
            tone: 'system',
            text: `Tip: ketik "inspect ${context.projects[0]?.slug ?? 'karya-design-system'}" atau tekan Tab.`,
          },
        ],
      }

    case 'inspect': {
      if (!argString) {
        return {
          lines: [
            {
              tone: 'error',
              text: `Masukkan slug proyek. Contoh: inspect ${context.projects[0]?.slug ?? 'karya-design-system'}`,
            },
          ],
        }
      }
      const opened = handlers.onInspectProject(argString)
      if (!opened) {
        return {
          lines: [
            {
              tone: 'error',
              text: `Studi kasus "${argString}" tidak ditemukan. Ketik "projects" untuk daftar slug.`,
            },
          ],
        }
      }
      return {
        lines: [
          {
            tone: 'success',
            text: `Membuka halaman studi kasus /projects/${argString}...`,
          },
        ],
      }
    }

    case 'goto': {
      if (!argString) {
        return {
          lines: [
            {
              tone: 'error',
              text: `Masukkan slug proyek. Contoh: goto ${context.projects[0]?.slug ?? 'karya-design-system'}`,
            },
          ],
        }
      }
      const navigated = handlers.onGotoProject(argString)
      if (!navigated) {
        return {
          lines: [
            {
              tone: 'error',
              text: `Halaman studi kasus "${argString}" tidak ditemukan.`,
            },
          ],
        }
      }
      return {
        lines: [
          {
            tone: 'success',
            text: `Menavigasi ke halaman studi kasus penuh /projects/${argString}...`,
          },
        ],
      }
    }

    case 'stack': {
      const normalizedLayer = argString.toLowerCase()
      const validLayers = ['frontend', 'backend', 'infra'] as const
      if (
        normalizedLayer
        && !validLayers.includes(normalizedLayer as (typeof validLayers)[number])
      ) {
        return {
          lines: [
            {
              tone: 'error',
              text: `Layer "${argString}" tidak valid. Gunakan: frontend, backend, atau infra.`,
            },
          ],
        }
      }

      const items = normalizedLayer
        ? context.stackItems.filter(item => item.layer === normalizedLayer)
        : context.stackItems

      return {
        lines: [
          {
            tone: 'accent',
            text: normalizedLayer
              ? `Stack Lapisan ${normalizedLayer.toUpperCase()} (${items.length}):`
              : `Matriks Stack Lengkap (${items.length} teknologi):`,
          },
          ...items.map(item => ({
            tone: 'output' as const,
            text: `  • ${item.name.padEnd(23, ' ')} [${item.layer}]`,
          })),
        ],
      }
    }

    case 'filter': {
      if (!argString) {
        handlers.onResetFilter()
        return {
          lines: [
            { tone: 'success', text: 'Filter arsitektur direset ke Semua Lapisan.' },
          ],
        }
      }
      const outcome = handlers.onFilterStack(argString)
      if (!outcome.matched) {
        return {
          lines: [
            {
              tone: 'error',
              text: `Teknologi "${argString}" tidak ditemukan di matriks stack.`,
            },
          ],
        }
      }
      handlers.onNavigateSection('stack')
      return {
        lines: [
          {
            tone: 'success',
            text: `Filter Stack aktif: ${outcome.label}. Lompat ke bagian Stack & Craft.`,
          },
        ],
      }
    }

    case 'contact':
      handlers.onNavigateSection('contact')
      return {
        lines: [
          { tone: 'accent', text: `Kontak Langsung — ${context.profile.email}` },
          {
            tone: 'output',
            text: `${context.profile.availabilityNote} (${context.profile.responseTime})`,
          },
          { tone: 'system', text: 'Lompat ke formulir pesan di bagian bawah halaman.' },
        ],
      }

    case 'copy-email': {
      const copied = await handlers.onCopyEmail()
      return {
        lines: [
          copied
            ? {
                tone: 'success',
                text: `Email ${context.profile.email} berhasil disalin ke clipboard.`,
              }
            : {
                tone: 'output',
                text: `Alamat email: ${context.profile.email}`,
              },
        ],
      }
    }

    case 'ping':
      return {
        lines: [
          {
            tone: 'success',
            text: 'pong · runtime=nuxt-4 · cms=nitro-json · mode=editorial-workbench',
          },
        ],
      }

    case 'theme': {
      const normalized = argString.toLowerCase()
      if (normalized && normalized !== 'light' && normalized !== 'dark' && normalized !== 'system') {
        return {
          lines: [
            {
              tone: 'error',
              text: `Mode tema "${argString}" tidak valid. Gunakan: light, dark, atau system.`,
            },
          ],
        }
      }
      const modeArg = normalized ? (normalized as 'light' | 'dark' | 'system') : undefined
      const applied = handlers.onToggleTheme ? handlers.onToggleTheme(modeArg) : (modeArg === 'dark' ? 'dark' : 'light')
      return {
        lines: [
          {
            tone: 'success',
            text: `Tema tampilan aktif: ${applied === 'dark' ? 'Dark Mode (Drafting Slate)' : 'Light Mode (Swiss Paper)'}.`,
          },
        ],
      }
    }

    case 'lang': {
      const normalized = argString.toLowerCase()
      if (normalized && normalized !== 'id' && normalized !== 'en') {
        return {
          lines: [
            {
              tone: 'error',
              text: `Bahasa "${argString}" tidak valid. Gunakan: id atau en.`,
            },
          ],
        }
      }
      const langArg = normalized ? (normalized as 'id' | 'en') : undefined
      const applied = handlers.onToggleLocale ? handlers.onToggleLocale(langArg) : (langArg ?? 'id')
      return {
        lines: [
          {
            tone: 'success',
            text: `Bahasa antarmuka aktif: ${applied === 'en' ? 'English (EN)' : 'Bahasa Indonesia (ID)'}.`,
          },
        ],
      }
    }

    default:
      return {
        lines: [
          {
            tone: 'error',
            text: `Perintah "${command}" tidak dikenali. Ketik "help" untuk daftar perintah.`,
          },
        ],
      }
  }
}

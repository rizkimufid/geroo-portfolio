import type { AppIconName } from './icons'
import type { SectionId } from './portfolio'

export type CommandGroup = 'Navigasi' | 'Studi Kasus' | 'Filter Arsitektur' | 'Aksi Cepat'

export interface CommandItem {
  readonly id: string
  readonly group: CommandGroup
  readonly title: string
  readonly subtitle?: string
  readonly icon: AppIconName
  readonly shortcutHint?: string
  readonly keywords: readonly string[]
  readonly badge?: string
  readonly isActive?: boolean
  readonly action: () => void | Promise<void>
}

export interface IndexedCommandEntry {
  readonly item: CommandItem
  readonly flatIndex: number
}

export interface GroupedCommands {
  readonly group: CommandGroup
  readonly entries: readonly IndexedCommandEntry[]
}

export type TerminalLineTone = 'input' | 'output' | 'system' | 'accent' | 'error' | 'success'

export interface TerminalLine {
  readonly id: string
  readonly tone: TerminalLineTone
  readonly text: string
  readonly prefix?: string
}

export interface TerminalQuickCommand {
  readonly id: string
  readonly command: string
  readonly label: string
  readonly icon: AppIconName
}

export interface TerminalActionHandlers {
  readonly onInspectProject: (slug: string) => boolean
  readonly onGotoProject: (slug: string) => boolean
  readonly onFilterStack: (query: string) => { matched: boolean; label: string }
  readonly onResetFilter: () => void
  readonly onNavigateSection: (sectionId: SectionId | 'stack' | 'philosophy') => void
  readonly onCopyEmail: () => Promise<boolean>
  readonly onToggleTheme?: (mode?: 'light' | 'dark' | 'system') => 'light' | 'dark'
  readonly onToggleLocale?: (next?: 'id' | 'en') => 'id' | 'en'
}

export interface TerminalExecutionOutput {
  readonly clear?: boolean
  readonly lines: readonly Omit<TerminalLine, 'id'>[]
}

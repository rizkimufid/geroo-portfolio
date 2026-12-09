import { describe, expect, it } from 'vitest'
import {
  filterCommands,
  groupFilteredCommands,
} from '~/composables/command-palette/useCommandRegistry'
import type { CommandItem } from '~~/shared/types/workbench'

const SAMPLE_COMMANDS: readonly CommandItem[] = [
  {
    id: 'nav-projects',
    group: 'Navigasi',
    title: 'Lompat ke Bagian: Studi Kasus',
    subtitle: '#projects',
    icon: 'folder-notch',
    keywords: ['projects', 'karya'],
    action: () => {},
  },
  {
    id: 'inspect-ledger',
    group: 'Studi Kasus',
    title: 'LedgerFlow Core — Inspektur Arsitektur',
    subtitle: 'Engine rekonsiliasi multi-tenant',
    icon: 'folder-notch',
    keywords: ['golang', 'postgresql', 'ledgerflow-core'],
    action: () => {},
  },
  {
    id: 'copy-email',
    group: 'Aksi Cepat',
    title: 'Salin Email (hello@geroo.dev)',
    icon: 'copy',
    keywords: ['email', 'kontak'],
    action: () => {},
  },
]

describe('useCommandRegistry search & grouping', () => {
  it('returns all commands on empty query and ranks title/keyword matches', () => {
    expect(filterCommands(SAMPLE_COMMANDS, '').length).toBe(3)

    const ledgerMatch = filterCommands(SAMPLE_COMMANDS, 'ledger golang')
    expect(ledgerMatch.length).toBe(1)
    expect(ledgerMatch[0]?.id).toBe('inspect-ledger')

    const noMatch = filterCommands(SAMPLE_COMMANDS, 'kubernetes-xyz-not-found')
    expect(noMatch).toEqual([])
  })

  it('groups commands in priority order with contiguous flat indices', () => {
    const grouped = groupFilteredCommands(SAMPLE_COMMANDS)
    expect(grouped.map(g => g.group)).toEqual(['Studi Kasus', 'Aksi Cepat', 'Navigasi'])

    const flatIndices = grouped.flatMap(group => group.entries.map(entry => entry.flatIndex))
    expect(flatIndices).toEqual([0, 1, 2])
  })
})

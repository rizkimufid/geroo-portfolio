import type { CommandGroup, CommandItem, GroupedCommands } from '~~/shared/types/workbench'

const COMMAND_GROUP_ORDER: readonly CommandGroup[] = [
  'Studi Kasus',
  'Aksi Cepat',
  'Filter Arsitektur',
  'Navigasi',
] as const

export function scoreCommandMatch(item: CommandItem, normalizedQuery: string): number {
  if (!normalizedQuery) {
    return 1
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean)
  const titleLower = item.title.toLowerCase()
  const subtitleLower = (item.subtitle ?? '').toLowerCase()
  const groupLower = item.group.toLowerCase()
  const keywordBlob = item.keywords.join(' ').toLowerCase()

  let totalScore = 0

  for (const token of tokens) {
    if (titleLower === token) {
      totalScore += 120
    }
    else if (titleLower.startsWith(token)) {
      totalScore += 80
    }
    else if (titleLower.includes(token)) {
      totalScore += 55
    }
    else if (keywordBlob.includes(token)) {
      totalScore += 40
    }
    else if (subtitleLower.includes(token)) {
      totalScore += 25
    }
    else if (groupLower.includes(token)) {
      totalScore += 15
    }
    else {
      return 0
    }
  }

  return totalScore
}

export function filterCommands(
  commands: readonly CommandItem[],
  rawQuery: string,
): CommandItem[] {
  const normalizedQuery = rawQuery.trim().toLowerCase()
  if (!normalizedQuery) {
    return [...commands]
  }

  return commands
    .map(item => ({ item, score: scoreCommandMatch(item, normalizedQuery) }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(entry => entry.item)
}

export function groupFilteredCommands(items: readonly CommandItem[]): GroupedCommands[] {
  const groups: GroupedCommands[] = []
  let runningIndex = 0

  for (const groupName of COMMAND_GROUP_ORDER) {
    const matching = items.filter(item => item.group === groupName)
    if (matching.length === 0) {
      continue
    }

    const entries = matching.map((item) => {
      const entry = { item, flatIndex: runningIndex }
      runningIndex += 1
      return entry
    })

    groups.push({
      group: groupName,
      entries,
    })
  }

  return groups
}

export function useCommandRegistry() {
  const router = useRouter()
  const route = useRoute()
  const { profile, navSections, projects, stackLayers } = usePortfolioData()
  const { setLayer, resetFilters, activeLayer, hasActiveFilter } = useStackFilter()
  const { navigateToSection, activeSectionId } = useActiveSection()
  const { copyText } = useClipboardCopy()
  const { requestTerminalFocus } = useTerminal()
  const { isDark, toggleTheme } = useTheme()
  const { copy, toggleLocale } = useLocale()

  const commands = computed<CommandItem[]>(() => {
    const caseStudyCommands: CommandItem[] = projects.value.map(project => ({
      id: `project-${project.slug}`,
      group: 'Studi Kasus',
      title: `${project.title} — Studi Kasus`,
      subtitle: project.tagline,
      icon: 'folder-notch',
      badge: project.indexLabel,
      isActive: route.path === `/projects/${project.slug}`,
      keywords: [project.slug, project.category, ...project.stackIds, 'case study', 'arsitektur', 'detail'],
      action: async () => {
        await router.push(`/projects/${project.slug}`)
      },
    }))

    const quickActions: CommandItem[] = [
      {
        id: 'action-toggle-theme',
        group: 'Aksi Cepat',
        title: isDark.value ? copy.value.command.switchToLight : copy.value.command.switchToDark,
        subtitle: 'Light / Dark Theme',
        icon: isDark.value ? 'sun' : 'moon',
        keywords: ['theme', 'tema', 'dark', 'light', 'gelap', 'terang', 'mode'],
        action: () => {
          toggleTheme()
        },
      },
      {
        id: 'action-toggle-locale',
        group: 'Aksi Cepat',
        title: copy.value.command.switchLanguage,
        subtitle: 'Indonesia (ID) ↔ English (EN)',
        icon: 'translate',
        keywords: ['lang', 'language', 'bahasa', 'english', 'indonesia', 'en', 'id', 'i18n'],
        action: () => {
          toggleLocale()
        },
      },
      {
        id: 'action-open-admin',
        group: 'Aksi Cepat',
        title: 'Buka CMS Admin Workbench (/admin)',
        subtitle: 'Kelola profil, studi kasus, stack, & pengalaman langsung dari browser',
        icon: 'pencil-simple',
        keywords: ['cms', 'admin', 'edit', 'dashboard', 'konten'],
        action: async () => {
          await router.push('/admin')
        },
      },
      {
        id: 'action-focus-terminal',
        group: 'Aksi Cepat',
        title: 'Fokus ke Terminal Workbench Interaktif',
        subtitle: 'Jalankan perintah CLI seperti whoami, stack, inspect',
        icon: 'terminal-window',
        keywords: ['cli', 'terminal', 'shell', 'console', 'prompt'],
        action: async () => {
          await navigateToSection('hero')
          requestTerminalFocus()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Aksi Cepat',
        title: `Salin Email (${profile.value.email})`,
        subtitle: 'Salin langsung alamat email utama ke clipboard',
        icon: 'copy',
        keywords: ['email', 'copy', 'kontak', 'hire', profile.value.email],
        action: async () => {
          await copyText(profile.value.email, 'global-email')
        },
      },
      ...profile.value.socials
        .filter(social => social.href.startsWith('http'))
        .map<CommandItem>(social => ({
          id: `social-${social.id}`,
          group: 'Aksi Cepat',
          title: `Buka Profil ${social.label}`,
          subtitle: social.handle,
          icon: social.icon,
          keywords: [social.label, social.handle, 'social', 'link'],
          action: () => {
            if (import.meta.client) {
              window.open(social.href, '_blank', 'noopener,noreferrer')
            }
          },
        })),
    ]

    const stackFilterCommands: CommandItem[] = [
      ...stackLayers.value.filter(layer => layer.id !== 'all').map<CommandItem>(layer => ({
        id: `filter-layer-${layer.id}`,
        group: 'Filter Arsitektur',
        title: `Lihat Stack: ${layer.label}`,
        subtitle: layer.description,
        icon: layer.icon,
        isActive: activeLayer.value === layer.id,
        keywords: ['filter', 'stack', layer.id, layer.label],
        action: async () => {
          setLayer(layer.id)
          await navigateToSection('stack')
        },
      })),
      ...(hasActiveFilter.value
        ? [
            {
              id: 'filter-reset',
              group: 'Filter Arsitektur' as const,
              title: 'Reset Semua Filter Stack',
              subtitle: 'Tampilkan kembali seluruh studi kasus',
              icon: 'funnel' as const,
              keywords: ['reset', 'clear', 'filter', 'semua'],
              action: () => {
                resetFilters()
              },
            },
          ]
        : []),
    ]

    const navigationCommands: CommandItem[] = navSections.map(section => ({
      id: `nav-${section.id}`,
      group: 'Navigasi',
      title: `Lompat ke Bagian: ${section.label}`,
      subtitle: section.href,
      icon: section.icon,
      isActive: activeSectionId.value === section.id,
      keywords: ['navigasi', 'section', 'scroll', section.label, section.id],
      action: async () => {
        await navigateToSection(section.id)
      },
    }))

    return [
      ...caseStudyCommands,
      ...quickActions.filter(item => import.meta.dev || item.id !== 'action-open-admin'),
      ...stackFilterCommands,
      ...navigationCommands,
    ]
  })

  return {
    commands,
  }
}

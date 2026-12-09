import type { TerminalLine } from '~~/shared/types/workbench'
import {
  autocompleteTerminalInput,
  executeTerminalInput,
  TERMINAL_QUICK_COMMANDS,
} from './useTerminalCommands'

const INITIAL_TERMINAL_LINES: readonly TerminalLine[] = [
  {
    id: 'boot-1',
    tone: 'system',
    text: 'geroo-workbench v1.1 · Nuxt 4 Frontend & Product Runtime siap.',
  },
  {
    id: 'boot-2',
    tone: 'output',
    text: 'Ketik "help" atau klik pintasan di atas untuk menjelajah karya & stack.',
  },
] as const

export function useTerminal() {
  const router = useRouter()
  const { profile, projects, stackItems, getProjectBySlug } = usePortfolioData()
  const { applyFilterQuery, resetFilters } = useStackFilter()
  const { navigateToSection } = useActiveSection()
  const { copyText } = useClipboardCopy()
  const { setTheme, toggleTheme } = useTheme()
  const { setLocale, toggleLocale } = useLocale()

  const lines = useState<TerminalLine[]>('workbench:terminal-lines', () => [
    ...INITIAL_TERMINAL_LINES,
  ])
  const commandHistory = useState<string[]>('workbench:terminal-history', () => [])
  const activeQuickChip = useState<string | null>('workbench:terminal-chip', () => null)
  const focusRequestTick = useState<number>('workbench:terminal-focus-tick', () => 0)
  const lineCounter = useState<number>('workbench:terminal-seq', () => 10)

  const currentInput = ref<string>('')
  const historyCursor = ref<number>(-1)
  const isFocused = ref<boolean>(false)

  function createLineId(): string {
    lineCounter.value += 1
    return `line-${lineCounter.value}`
  }

  function requestTerminalFocus() {
    focusRequestTick.value += 1
  }

  async function runCommand(explicitCommand?: string) {
    const raw = (explicitCommand ?? currentInput.value).trim()
    if (!raw) {
      return
    }

    const matchingChip = TERMINAL_QUICK_COMMANDS.find(
      chip => chip.command === raw.toLowerCase(),
    )
    activeQuickChip.value = matchingChip?.id ?? null

    lines.value = [
      ...lines.value,
      {
        id: createLineId(),
        tone: 'input',
        prefix: `${profile.value.handle}@workbench:~$`,
        text: raw,
      },
    ]

    commandHistory.value = [raw, ...commandHistory.value.filter(entry => entry !== raw)].slice(0, 30)
    historyCursor.value = -1
    currentInput.value = ''

    const output = await executeTerminalInput(
      raw,
      {
        onInspectProject: (slug) => {
          const found = getProjectBySlug(slug)
          if (!found) {
            return false
          }
          void router.push(`/projects/${found.slug}`)
          return true
        },
        onGotoProject: (slug) => {
          const found = getProjectBySlug(slug)
          if (!found) {
            return false
          }
          void router.push(`/projects/${found.slug}`)
          return true
        },
        onFilterStack: query => applyFilterQuery(query),
        onResetFilter: () => resetFilters(),
        onNavigateSection: sectionId => void navigateToSection(sectionId),
        onCopyEmail: () => copyText(profile.value.email, 'terminal-email'),
        onToggleTheme: (mode) => {
          if (mode) {
            return setTheme(mode)
          }
          return toggleTheme()
        },
        onToggleLocale: (next) => {
          if (next) {
            return setLocale(next)
          }
          return toggleLocale()
        },
      },
      {
        profile: profile.value,
        projects: projects.value,
        stackItems: stackItems.value,
      },
    )

    if (output.clear) {
      activeQuickChip.value = null
      lines.value = output.lines.map(line => ({
        ...line,
        id: createLineId(),
      }))
      return
    }

    const appended = output.lines.map(line => ({
      ...line,
      id: createLineId(),
    }))

    lines.value = [...lines.value, ...appended].slice(-80)
  }

  function handleInputKeydown(event: KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault()
      currentInput.value = autocompleteTerminalInput(currentInput.value, {
        profile: profile.value,
        projects: projects.value,
        stackItems: stackItems.value,
      })
      return
    }

    if (event.key === 'ArrowUp') {
      if (commandHistory.value.length === 0) {
        return
      }
      event.preventDefault()
      const nextIndex = Math.min(historyCursor.value + 1, commandHistory.value.length - 1)
      historyCursor.value = nextIndex
      currentInput.value = commandHistory.value[nextIndex] ?? ''
      return
    }

    if (event.key === 'ArrowDown') {
      if (historyCursor.value <= 0) {
        historyCursor.value = -1
        currentInput.value = ''
        return
      }
      event.preventDefault()
      const nextIndex = historyCursor.value - 1
      historyCursor.value = nextIndex
      currentInput.value = commandHistory.value[nextIndex] ?? ''
    }
  }

  function setFocused(focused: boolean) {
    isFocused.value = focused
  }

  return {
    lines: readonly(lines),
    quickCommands: TERMINAL_QUICK_COMMANDS,
    activeQuickChip: readonly(activeQuickChip),
    focusRequestTick: readonly(focusRequestTick),
    currentInput,
    isFocused: readonly(isFocused),
    runCommand,
    handleInputKeydown,
    setFocused,
    requestTerminalFocus,
  }
}

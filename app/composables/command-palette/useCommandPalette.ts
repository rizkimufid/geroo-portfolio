import type { CommandItem } from '~~/shared/types/workbench'
import { filterCommands, groupFilteredCommands, useCommandRegistry } from './useCommandRegistry'

export function useCommandPalette() {
  const { commands } = useCommandRegistry()

  const isOpen = useState<boolean>('workbench:palette-open', () => false)
  const query = useState<string>('workbench:palette-query', () => '')
  const activeIndex = useState<number>('workbench:palette-index', () => 0)

  let previousFocusedElement: HTMLElement | null = null

  const filteredList = computed<CommandItem[]>(() => {
    const matched = filterCommands(commands.value, query.value)
    const grouped = groupFilteredCommands(matched)
    return grouped.flatMap(group => group.entries.map(entry => entry.item))
  })

  const groupedCommands = computed(() => {
    const matched = filterCommands(commands.value, query.value)
    return groupFilteredCommands(matched)
  })

  watch(query, () => {
    activeIndex.value = 0
  })

  function openPalette() {
    if (import.meta.client && document.activeElement instanceof HTMLElement) {
      previousFocusedElement = document.activeElement
    }
    query.value = ''
    activeIndex.value = 0
    isOpen.value = true
  }

  function closePalette() {
    isOpen.value = false
    if (import.meta.client && previousFocusedElement) {
      const el = previousFocusedElement
      previousFocusedElement = null
      nextTick(() => {
        if (el.isConnected) {
          el.focus()
        }
      })
    }
    else {
      previousFocusedElement = null
    }
  }

  function togglePalette() {
    if (isOpen.value) {
      closePalette()
    }
    else {
      openPalette()
    }
  }

  function setActiveIndex(index: number) {
    if (index >= 0 && index < filteredList.value.length) {
      activeIndex.value = index
    }
  }

  function moveSelection(delta: 1 | -1) {
    const total = filteredList.value.length
    if (total === 0) {
      return
    }
    activeIndex.value = (activeIndex.value + delta + total) % total
  }

  async function executeItem(item: CommandItem | undefined) {
    if (!item) {
      return
    }
    isOpen.value = false
    previousFocusedElement = null
    await item.action()
  }

  async function executeActive() {
    const current = filteredList.value[activeIndex.value]
    await executeItem(current)
  }

  function handlePaletteKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveSelection(1)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveSelection(-1)
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      void executeActive()
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      closePalette()
    }
  }

  function registerGlobalPaletteShortcuts() {
    function onWindowKeydown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        togglePalette()
      }
    }

    onMounted(() => {
      window.addEventListener('keydown', onWindowKeydown)
    })

    onScopeDispose(() => {
      if (import.meta.client) {
        window.removeEventListener('keydown', onWindowKeydown)
      }
    })
  }

  return {
    isOpen: readonly(isOpen),
    query,
    activeIndex: readonly(activeIndex),
    filteredList,
    groupedCommands,
    openPalette,
    closePalette,
    togglePalette,
    setActiveIndex,
    moveSelection,
    executeItem,
    executeActive,
    handlePaletteKeydown,
    registerGlobalPaletteShortcuts,
  }
}

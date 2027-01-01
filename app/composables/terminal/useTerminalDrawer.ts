export function useTerminalDrawer() {
  const isOpen = useState<boolean>('workbench:terminal-drawer-open', () => false)
  const { requestTerminalFocus } = useTerminal()

  function openDrawer() {
    isOpen.value = true
    nextTick(() => {
      requestTerminalFocus()
    })
  }

  function closeDrawer() {
    isOpen.value = false
  }

  function toggleDrawer() {
    if (isOpen.value) {
      closeDrawer()
    }
    else {
      openDrawer()
    }
  }

  function registerDrawerShortcut() {
    if (!import.meta.client) {
      return
    }

    function onKeydown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'j') {
        event.preventDefault()
        toggleDrawer()
      }
      else if (event.key === 'Escape' && isOpen.value) {
        closeDrawer()
      }
    }

    onMounted(() => {
      window.addEventListener('keydown', onKeydown)
    })

    onScopeDispose(() => {
      window.removeEventListener('keydown', onKeydown)
    })
  }

  return {
    isOpen: readonly(isOpen),
    openDrawer,
    closeDrawer,
    toggleDrawer,
    registerDrawerShortcut,
  }
}

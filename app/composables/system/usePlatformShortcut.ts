export function usePlatformShortcut() {
  const isMac = ref<boolean>(false)
  const shortcutLabel = ref<string>('Ctrl K')

  onMounted(() => {
    const platform = navigator.platform || navigator.userAgent || ''
    if (/Mac|iPhone|iPad|iPod/i.test(platform)) {
      isMac.value = true
      shortcutLabel.value = '⌘K'
    }
  })

  return {
    isMac: readonly(isMac),
    shortcutLabel: readonly(shortcutLabel),
  }
}

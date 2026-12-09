export function useClipboardCopy(resetDelayMs = 2200) {
  const copiedKey = ref<string | null>(null)
  let resetTimer: ReturnType<typeof setTimeout> | null = null

  function clearResetTimer() {
    if (resetTimer !== null) {
      clearTimeout(resetTimer)
      resetTimer = null
    }
  }

  function isCopied(key = 'default'): boolean {
    return copiedKey.value === key
  }

  async function copyText(value: string, key = 'default'): Promise<boolean> {
    if (!import.meta.client || typeof navigator === 'undefined' || !navigator.clipboard) {
      return false
    }

    try {
      await navigator.clipboard.writeText(value)
      copiedKey.value = key
      clearResetTimer()
      resetTimer = setTimeout(() => {
        if (copiedKey.value === key) {
          copiedKey.value = null
        }
      }, resetDelayMs)
      return true
    }
    catch {
      return false
    }
  }

  onScopeDispose(clearResetTimer)

  return {
    copiedKey: readonly(copiedKey),
    isCopied,
    copyText,
  }
}

export type TablistOrientation = 'horizontal' | 'vertical' | 'both'

export function resolveTablistTargetIndex(
  key: string,
  currentIndex: number,
  total: number,
  orientation: TablistOrientation = 'horizontal',
): number | null {
  if (total <= 0) {
    return null
  }

  const normalizedCurrent = currentIndex >= 0 && currentIndex < total ? currentIndex : 0
  const allowHorizontal = orientation === 'horizontal' || orientation === 'both'
  const allowVertical = orientation === 'vertical' || orientation === 'both'

  if (key === 'Home') {
    return 0
  }
  if (key === 'End') {
    return total - 1
  }

  if ((allowHorizontal && key === 'ArrowRight') || (allowVertical && key === 'ArrowDown')) {
    return (normalizedCurrent + 1) % total
  }

  if ((allowHorizontal && key === 'ArrowLeft') || (allowVertical && key === 'ArrowUp')) {
    return (normalizedCurrent - 1 + total) % total
  }

  return null
}

export function useTablistNavigation<T>(
  items: MaybeRefOrGetter<readonly T[]>,
  getKey: (item: T) => string,
  getActiveKey: () => string | null | undefined,
  onSelect: (key: string) => void,
  orientation: TablistOrientation = 'both',
) {
  const tablistRef = ref<HTMLElement | null>(null)

  function handleTabKeydown(event: KeyboardEvent, currentIndex: number) {
    const list = toValue(items)
    const targetIndex = resolveTablistTargetIndex(event.key, currentIndex, list.length, orientation)
    if (targetIndex === null) {
      return
    }

    const targetItem = list[targetIndex]
    if (!targetItem) {
      return
    }

    event.preventDefault()
    const nextKey = getKey(targetItem)
    if (nextKey !== getActiveKey()) {
      onSelect(nextKey)
    }

    nextTick(() => {
      const buttons = tablistRef.value?.querySelectorAll<HTMLElement>('[role="tab"]')
      buttons?.[targetIndex]?.focus()
    })
  }

  return {
    tablistRef,
    handleTabKeydown,
  }
}

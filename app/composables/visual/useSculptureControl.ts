export function useSculptureControl() {
  const isPaused = useState<boolean>('visual:sculpture-paused', () => false)
  const highlightTick = useState<number>('visual:sculpture-highlight-tick', () => 0)

  function setSculpturePaused(val: boolean) {
    isPaused.value = val
  }

  function toggleSculptureMotion() {
    isPaused.value = !isPaused.value
  }

  function triggerSculptureHighlight() {
    highlightTick.value += 1
  }

  return {
    isPaused: readonly(isPaused),
    highlightTick: readonly(highlightTick),
    setSculpturePaused,
    toggleSculptureMotion,
    triggerSculptureHighlight,
  }
}

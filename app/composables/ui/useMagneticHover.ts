export function useSpotlight() {
  function handleSpotlightMove(event: PointerEvent) {
    const target = event.currentTarget as HTMLElement | null
    if (!target) {
      return
    }
    const rect = target.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    target.style.setProperty('--spot-x', `${x}px`)
    target.style.setProperty('--spot-y', `${y}px`)
  }

  function handleMagneticMove(event: PointerEvent, strength = 0.22) {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const target = event.currentTarget as HTMLElement | null
    if (!target) {
      return
    }
    const rect = target.getBoundingClientRect()
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength
    target.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`
  }

  function handleMagneticLeave(event: PointerEvent) {
    const target = event.currentTarget as HTMLElement | null
    if (!target) {
      return
    }
    target.style.transform = 'translate3d(0px, 0px, 0px)'
  }

  return {
    handleSpotlightMove,
    handleMagneticMove,
    handleMagneticLeave,
  }
}

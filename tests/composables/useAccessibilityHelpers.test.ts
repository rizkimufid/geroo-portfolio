import { describe, expect, it } from 'vitest'
import { computeNextFocusIndex } from '~/composables/ui/useFocusTrap'
import { resolveTablistTargetIndex } from '~/composables/ui/useTablistNavigation'

describe('accessibility navigation helpers', () => {
  it('wraps Tab and Shift+Tab focus indices cleanly inside dialogs', () => {
    expect(computeNextFocusIndex(-1, 4, false)).toBe(0)
    expect(computeNextFocusIndex(0, 4, false)).toBe(1)
    expect(computeNextFocusIndex(3, 4, false)).toBe(0)
    expect(computeNextFocusIndex(0, 4, true)).toBe(3)
    expect(computeNextFocusIndex(2, 4, true)).toBe(1)
    expect(computeNextFocusIndex(0, 0, false)).toBe(-1)
  })

  it('resolves arrow, Home, and End keys for WAI-ARIA tablists', () => {
    expect(resolveTablistTargetIndex('ArrowRight', 0, 4, 'horizontal')).toBe(1)
    expect(resolveTablistTargetIndex('ArrowLeft', 0, 4, 'horizontal')).toBe(3)
    expect(resolveTablistTargetIndex('ArrowDown', 1, 4, 'both')).toBe(2)
    expect(resolveTablistTargetIndex('ArrowUp', 0, 4, 'both')).toBe(3)
    expect(resolveTablistTargetIndex('Home', 2, 4, 'both')).toBe(0)
    expect(resolveTablistTargetIndex('End', 1, 4, 'both')).toBe(3)
    expect(resolveTablistTargetIndex('Enter', 1, 4, 'both')).toBeNull()
    expect(resolveTablistTargetIndex('ArrowDown', 1, 4, 'horizontal')).toBeNull()
  })
})

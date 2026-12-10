const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export function getFocusableElements(container: HTMLElement | null | undefined): HTMLElement[] {
  if (!container) {
    return []
  }
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    el => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
  )
}

export function computeNextFocusIndex(
  currentIndex: number,
  total: number,
  shiftKey: boolean,
): number {
  if (total <= 0) {
    return -1
  }
  if (shiftKey) {
    return currentIndex <= 0 ? total - 1 : currentIndex - 1
  }
  return currentIndex === -1 || currentIndex >= total - 1 ? 0 : currentIndex + 1
}

export interface UseFocusTrapOptions {
  readonly initialFocusRef?: Ref<HTMLElement | null>
  readonly onEscape?: () => void
  readonly restoreFocus?: boolean
}

export function useFocusTrap(
  containerRef: Ref<HTMLElement | null>,
  isOpen: MaybeRefOrGetter<boolean>,
  options: UseFocusTrapOptions = {},
) {
  const shouldRestore = options.restoreFocus ?? true
  let previousFocusedElement: HTMLElement | null = null
  let listening = false

  function onWindowKeydown(event: KeyboardEvent) {
    if (!toValue(isOpen)) {
      return
    }

    if (event.key === 'Escape' && options.onEscape) {
      event.preventDefault()
      options.onEscape()
      return
    }

    if (event.key !== 'Tab') {
      return
    }

    const focusables = getFocusableElements(containerRef.value)
    if (focusables.length === 0) {
      event.preventDefault()
      return
    }

    const activeEl = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const currentIndex = activeEl ? focusables.indexOf(activeEl) : -1
    const nextIndex = computeNextFocusIndex(currentIndex, focusables.length, event.shiftKey)
    const target = focusables[nextIndex]

    if (target) {
      event.preventDefault()
      target.focus()
    }
  }

  function attachListener() {
    if (import.meta.client && !listening) {
      window.addEventListener('keydown', onWindowKeydown)
      listening = true
    }
  }

  function detachListener() {
    if (import.meta.client && listening) {
      window.removeEventListener('keydown', onWindowKeydown)
      listening = false
    }
  }

  watch(
    () => toValue(isOpen),
    (opened, wasOpened) => {
      if (!import.meta.client) {
        return
      }

      if (opened) {
        if (document.activeElement instanceof HTMLElement) {
          previousFocusedElement = document.activeElement
        }
        attachListener()
        nextTick(() => {
          const preferred = options.initialFocusRef?.value
          if (preferred) {
            preferred.focus()
            return
          }
          const firstFocusable = getFocusableElements(containerRef.value)[0]
          firstFocusable?.focus()
        })
      }
      else if (wasOpened) {
        detachListener()
        if (shouldRestore && previousFocusedElement) {
          const target = previousFocusedElement
          previousFocusedElement = null
          nextTick(() => {
            if (target.isConnected) {
              target.focus()
            }
          })
        }
        else {
          previousFocusedElement = null
        }
      }
    },
    { immediate: true },
  )

  onScopeDispose(() => {
    detachListener()
  })
}

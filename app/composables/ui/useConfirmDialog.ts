import type { AppIconName } from '~~/shared/types/icons'

export interface ConfirmDialogOptions {
  readonly title: string
  readonly description: string
  readonly confirmLabel?: string
  readonly cancelLabel?: string
  readonly tone?: 'danger' | 'default'
  readonly icon?: AppIconName
}

interface PendingConfirmResolver {
  resolve: (accepted: boolean) => void
}

const DEFAULT_OPTIONS: ConfirmDialogOptions = {
  title: 'Konfirmasi Aksi',
  description: 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
  confirmLabel: 'Lanjutkan',
  cancelLabel: 'Batal',
  tone: 'default',
  icon: 'warning-circle',
}

let activeResolver: PendingConfirmResolver | null = null
let previousFocusedElement: HTMLElement | null = null

export function useConfirmDialog() {
  const isOpen = useState<boolean>('ui:confirm-open', () => false)
  const options = useState<ConfirmDialogOptions>('ui:confirm-options', () => DEFAULT_OPTIONS)

  function restoreFocus() {
    if (import.meta.client && previousFocusedElement) {
      const target = previousFocusedElement
      previousFocusedElement = null
      nextTick(() => target.focus())
    }
  }

  function settle(accepted: boolean) {
    isOpen.value = false
    const current = activeResolver
    activeResolver = null
    restoreFocus()
    current?.resolve(accepted)
  }

  function confirm(nextOptions: ConfirmDialogOptions): Promise<boolean> {
    if (activeResolver) {
      activeResolver.resolve(false)
      activeResolver = null
    }

    if (import.meta.client && document.activeElement instanceof HTMLElement) {
      previousFocusedElement = document.activeElement
    }

    options.value = {
      ...DEFAULT_OPTIONS,
      ...nextOptions,
    }
    isOpen.value = true

    return new Promise<boolean>((resolve) => {
      activeResolver = { resolve }
    })
  }

  function accept() {
    settle(true)
  }

  function cancel() {
    settle(false)
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault()
      cancel()
    }
  }

  return {
    isOpen: readonly(isOpen),
    options: readonly(options),
    confirm,
    accept,
    cancel,
    handleKeydown,
  }
}

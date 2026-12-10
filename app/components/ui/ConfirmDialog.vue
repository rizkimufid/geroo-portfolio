<script setup lang="ts">
const { isOpen, options, accept, cancel } = useConfirmDialog()
const confirmButtonRef = ref<HTMLButtonElement | null>(null)
const dialogPanelRef = ref<HTMLElement | null>(null)

useFocusTrap(dialogPanelRef, isOpen, {
  initialFocusRef: confirmButtonRef,
  onEscape: cancel,
  restoreFocus: false,
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150 ease-expo"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-100 ease-expo"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 backdrop-blur-xs sm:items-center sm:p-4"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
        @click.self="cancel"
      >
        <div
          ref="dialogPanelRef"
          class="w-full rounded-t-2xl border-t border-line-strong bg-surface p-6 pb-8 shadow-2xl sm:max-w-md sm:rounded-2xl sm:border sm:p-7"
        >
          <div
            aria-hidden="true"
            class="mx-auto mb-5 h-1.5 w-11 rounded-full bg-line-strong sm:hidden"
          />

          <div class="flex items-start gap-3.5">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-xl border"
              :class="
                options.tone === 'danger'
                  ? 'border-accent/40 bg-accent-soft text-accent'
                  : 'border-line bg-surface-sunken text-ink'
              "
            >
              <AppIcon
                :name="options.icon ?? 'warning-circle'"
                :active="true"
                :size="20"
              />
            </div>

            <div class="space-y-1.5">
              <h2
                id="confirm-dialog-title"
                class="font-serif text-2xl leading-snug text-ink"
              >
                {{ options.title }}
              </h2>
              <p
                id="confirm-dialog-desc"
                class="text-sm leading-relaxed text-ink-secondary"
              >
                {{ options.description }}
              </p>
            </div>
          </div>

          <div class="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              class="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink sm:min-h-0"
              @click="cancel"
            >
              {{ options.cancelLabel ?? 'Batal' }}
            </button>

            <button
              ref="confirmButtonRef"
              type="button"
              class="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-surface transition-colors sm:min-h-0"
              :class="
                options.tone === 'danger'
                  ? 'bg-accent hover:bg-ink'
                  : 'bg-ink hover:bg-accent'
              "
              @click="accept"
            >
              {{ options.confirmLabel ?? 'Lanjutkan' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

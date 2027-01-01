<script setup lang="ts">
const { isOpen, closeDrawer, toggleDrawer, registerDrawerShortcut } = useTerminalDrawer()
const { isMac } = usePlatformShortcut()

const shortcutHint = computed(() => (isMac.value ? '⌘J' : 'Ctrl+J'))

registerDrawerShortcut()
</script>

<template>
  <div class="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
    <!-- Floating Drawer Panel -->
    <Transition
      enter-active-class="transition-all duration-200 ease-expo"
      enter-from-class="opacity-0 translate-y-3 scale-[0.98]"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-all duration-150 ease-expo"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-2 scale-[0.98]"
    >
      <div
        v-if="isOpen"
        role="dialog"
        aria-modal="false"
        aria-label="workbench.cli Terminal"
        class="mb-3 w-[calc(100vw-2rem)] max-w-[540px] shadow-[0_24px_70px_rgba(23,23,23,0.18)]"
      >
        <TerminalWidget
          closable
          @close="closeDrawer"
        />
      </div>
    </Transition>

    <!-- Floating Trigger Pill -->
    <div class="flex justify-end">
      <button
        type="button"
        :aria-expanded="isOpen"
        aria-label="Buka atau tutup workbench.cli"
        class="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-ink px-4 text-xs font-semibold text-paper shadow-[0_10px_28px_rgba(23,23,23,0.18)] transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:opacity-95"
        @click="toggleDrawer"
      >
        <AppIcon
          :name="isOpen ? 'x' : 'terminal-window'"
          :active="isOpen"
          :size="15"
        />
        <span class="font-terminal">CLI</span>
        <kbd class="hidden rounded-full bg-paper/15 px-2 py-0.5 font-terminal text-[10px] font-medium text-paper/90 sm:inline">
          {{ shortcutHint }}
        </kbd>
      </button>
    </div>
  </div>
</template>

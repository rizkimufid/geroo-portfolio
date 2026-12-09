<script setup lang="ts">
const { profile } = usePortfolioData()
const {
  lines,
  quickCommands,
  activeQuickChip,
  focusRequestTick,
  currentInput,
  isFocused,
  runCommand,
  handleInputKeydown,
  setFocused,
} = useTerminal()

const terminalInputRef = ref<HTMLInputElement | null>(null)
const logViewportRef = ref<HTMLElement | null>(null)

function focusTerminalInput() {
  terminalInputRef.value?.focus()
}

watch(focusRequestTick, () => {
  nextTick(() => {
    focusTerminalInput()
  })
})

watch(
  () => lines.value.length,
  () => {
    nextTick(() => {
      const container = logViewportRef.value
      if (container) {
        container.scrollTop = container.scrollHeight
      }
    })
  },
)
</script>

<template>
  <aside
    aria-label="Terminal Workbench Interaktif"
    class="flex flex-col justify-between rounded-2xl border bg-surface-sunken p-5 transition-colors duration-200 sm:p-6 lg:col-span-5"
    :class="isFocused ? 'border-ink/40 ring-1 ring-ink/10' : 'border-line'"
    @click="focusTerminalInput"
  >
    <div class="space-y-3">
      <div class="flex items-center justify-between gap-2 border-b border-line pb-3">
        <div class="flex items-center gap-2">
          <AppIcon
            name="terminal-window"
            :active="isFocused"
            :size="18"
            :class="isFocused ? 'text-accent' : 'text-ink-secondary'"
          />
          <span class="font-mono text-xs font-semibold tracking-tight text-ink">
            workbench.cli
          </span>
        </div>
        <span class="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          {{ isFocused ? 'active · tab complete' : 'klik untuk ketik' }}
        </span>
      </div>

      <div
        class="flex flex-wrap items-center gap-1.5"
        role="toolbar"
        aria-label="Pintasan perintah terminal"
      >
        <button
          v-for="chip in quickCommands"
          :key="chip.id"
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors"
          :class="
            activeQuickChip === chip.id
              ? 'border-accent bg-accent-soft font-medium text-accent-ink'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          "
          @click.stop="runCommand(chip.command)"
        >
          <AppIcon
            :name="chip.icon"
            :active="activeQuickChip === chip.id"
            :size="13"
            :class="activeQuickChip === chip.id ? 'text-accent' : 'text-ink-faint'"
          />
          <span>{{ chip.label }}</span>
        </button>
      </div>
    </div>

    <div
      ref="logViewportRef"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      class="my-4 h-56 overflow-y-auto rounded-xl border border-line bg-surface p-3.5 font-mono text-xs leading-relaxed sm:h-64"
    >
      <div
        v-for="line in lines"
        :key="line.id"
        class="py-0.5 break-words whitespace-pre-wrap"
      >
        <template v-if="line.tone === 'input'">
          <span class="font-semibold text-accent">{{ line.prefix }}</span>
          <span class="ml-1.5 font-medium text-ink">{{ line.text }}</span>
        </template>
        <span
          v-else-if="line.tone === 'accent'"
          class="font-semibold text-ink"
        >{{ line.text }}</span>
        <span
          v-else-if="line.tone === 'success'"
          class="font-medium text-status"
        >{{ line.text }}</span>
        <span
          v-else-if="line.tone === 'error'"
          class="font-medium text-accent"
        >{{ line.text }}</span>
        <span
          v-else-if="line.tone === 'system'"
          class="text-ink-faint"
        >{{ line.text }}</span>
        <span
          v-else
          class="text-ink-secondary"
        >{{ line.text }}</span>
      </div>
    </div>

    <form
      class="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2"
      @submit.prevent="runCommand()"
    >
      <span class="shrink-0 font-mono text-xs font-semibold text-accent">
        {{ profile.handle }}@wb:~$
      </span>
      <label
        for="workbench-cli-input"
        class="sr-only"
      >Perintah Terminal</label>
      <input
        id="workbench-cli-input"
        ref="terminalInputRef"
        v-model="currentInput"
        type="text"
        autocomplete="off"
        spellcheck="false"
        placeholder="ketik help, stack, inspect..."
        class="w-full bg-transparent font-mono text-xs text-ink placeholder:text-ink-faint focus:outline-none"
        @focus="setFocused(true)"
        @blur="setFocused(false)"
        @keydown="handleInputKeydown"
      >
      <button
        type="submit"
        aria-label="Jalankan perintah"
        class="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md p-1 text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
      >
        <AppIcon
          name="key-return"
          :active="currentInput.trim().length > 0"
          :size="15"
        />
      </button>
    </form>
  </aside>
</template>

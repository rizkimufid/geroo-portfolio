<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    closable?: boolean
  }>(),
  {
    closable: false,
  },
)

const emit = defineEmits<{
  close: []
}>()

const { profile } = usePortfolioData()
const { copy, locale } = useLocale()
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
  <BaseCard
    padding="none"
    class="overflow-hidden transition-colors duration-200"
    :class="isFocused ? 'border-accent ring-2 ring-accent/15' : 'border-line'"
    @click="focusTerminalInput"
  >
    <!-- Window Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-sunken/70 px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <div class="flex items-center gap-1.5" aria-hidden="true">
          <span class="size-2.5 rounded-full bg-line-strong" />
          <span class="size-2.5 rounded-full bg-line-strong" />
          <span class="size-2.5 rounded-full bg-line-strong" />
        </div>
        <span class="font-terminal text-xs font-semibold text-ink">
          workbench.cli
        </span>
      </div>

      <div class="flex items-center gap-2">
        <BaseBadge
          :tone="isFocused ? 'accent' : 'neutral'"
          :dot="isFocused"
        >
          {{ isFocused ? (locale === 'id' ? 'Aktif · Tab autocomplete' : 'Active · Tab autocomplete') : (locale === 'id' ? 'Klik untuk ketik' : 'Click to type') }}
        </BaseBadge>

        <button
          v-if="props.closable"
          type="button"
          aria-label="Tutup workbench.cli"
          class="inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
          @click.stop="emit('close')"
        >
          <AppIcon
            name="x"
            :size="13"
          />
        </button>
      </div>
    </div>

    <!-- Quick Commands -->
    <div
      class="flex flex-wrap items-center gap-1.5 border-b border-line px-5 py-3"
      role="toolbar"
      aria-label="Pintasan perintah terminal"
    >
      <button
        v-for="chip in quickCommands"
        :key="chip.id"
        type="button"
        class="font-terminal inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors"
        :class="
          activeQuickChip === chip.id
            ? 'border-accent bg-accent text-white dark:text-[#0b0f19]'
            : 'border-line bg-surface-sunken text-ink-secondary hover:border-line-strong hover:text-ink'
        "
        @click.stop="runCommand(chip.command)"
      >
        <span>{{ chip.label }}</span>
      </button>
    </div>

    <!-- Output Log -->
    <div
      ref="logViewportRef"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      class="font-terminal h-60 overflow-y-auto bg-surface p-5 text-xs leading-relaxed"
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
          class="font-semibold text-accent"
        >{{ line.text }}</span>
        <span
          v-else-if="line.tone === 'success'"
          class="font-semibold text-status"
        >{{ line.text }}</span>
        <span
          v-else-if="line.tone === 'error'"
          class="font-medium text-danger"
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

    <!-- Prompt Input -->
    <form
      class="flex items-center gap-2.5 border-t border-line bg-surface-sunken/50 px-5 py-3"
      @submit.prevent="runCommand()"
    >
      <span class="font-terminal shrink-0 text-xs font-semibold text-accent">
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
        :placeholder="copy.playground.terminalPlaceholder"
        class="font-terminal w-full bg-transparent text-xs text-ink placeholder:text-ink-faint focus:outline-none"
        @focus="setFocused(true)"
        @blur="setFocused(false)"
        @keydown="handleInputKeydown"
      >
      <BaseButton
        type="submit"
        size="sm"
        aria-label="Jalankan perintah"
        class="size-8 !px-0"
      >
        <AppIcon
          name="key-return"
          :active="currentInput.trim().length > 0"
          :size="14"
        />
      </BaseButton>
    </form>
  </BaseCard>
</template>

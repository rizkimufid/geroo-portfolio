<script setup lang="ts">
const {
  isOpen,
  query,
  activeIndex,
  groupedCommands,
  filteredList,
  closePalette,
  setActiveIndex,
  executeItem,
  handlePaletteKeydown,
} = useCommandPalette()

const { copy } = useLocale()
const searchInputRef = ref<HTMLInputElement | null>(null)
const palettePanelRef = ref<HTMLElement | null>(null)

const activeOptionId = computed(() => {
  const active = filteredList.value[activeIndex.value]
  return active ? `command-option-${active.id}` : undefined
})

useFocusTrap(palettePanelRef, isOpen, {
  initialFocusRef: searchInputRef,
  onEscape: closePalette,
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
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/65 backdrop-blur-xs sm:items-start sm:px-4 sm:pt-[14vh]"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette Workbench"
        @click.self="closePalette"
        @keydown="handlePaletteKeydown"
      >
        <div
          ref="palettePanelRef"
          class="flex max-h-[84dvh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-line-strong bg-paper shadow-2xl sm:max-h-[75vh] sm:max-w-xl sm:rounded-2xl sm:border"
        >
          <div
            aria-hidden="true"
            class="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-line-strong sm:hidden"
          />
          <div class="flex items-center gap-3 border-b border-line px-4 py-3.5">
            <AppIcon
              name="magnifying-glass"
              :active="query.trim().length > 0"
              :size="18"
              class="text-accent"
            />
            <label
              for="command-palette-input"
              class="sr-only"
            >{{ copy.command.placeholder }}</label>
            <input
              id="command-palette-input"
              ref="searchInputRef"
              v-model="query"
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-controls="command-palette-listbox"
              :aria-expanded="filteredList.length > 0"
              :aria-activedescendant="activeOptionId"
              autocomplete="off"
              :placeholder="copy.command.placeholder"
              class="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            >
            <button
              type="button"
              class="min-h-[44px] min-w-[44px] cursor-pointer rounded-md border border-line bg-surface-sunken px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink sm:min-h-0 sm:min-w-0 sm:px-2 sm:py-0.5"
              @click="closePalette"
            >
              ESC
            </button>
          </div>

          <div
            v-if="filteredList.length > 0"
            id="command-palette-listbox"
            role="listbox"
            aria-label="Daftar hasil perintah"
            class="max-h-[58vh] overflow-y-auto p-2"
          >
            <div
              v-for="group in groupedCommands"
              :key="group.group"
              class="mb-2 last:mb-0"
            >
              <div class="px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-faint">
                {{ copy.command.groups[group.group] }}
              </div>

              <button
                v-for="entry in group.entries"
                :id="`command-option-${entry.item.id}`"
                :key="entry.item.id"
                type="button"
                role="option"
                :aria-selected="entry.flatIndex === activeIndex"
                class="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors"
                :class="
                  entry.flatIndex === activeIndex
                    ? 'bg-surface-hover text-ink'
                    : 'text-ink-secondary hover:bg-surface'
                "
                @mouseenter="setActiveIndex(entry.flatIndex)"
                @click="executeItem(entry.item)"
              >
                <div class="flex min-w-0 items-center gap-3">
                  <AppIcon
                    :name="entry.item.icon"
                    :active="entry.flatIndex === activeIndex || Boolean(entry.item.isActive)"
                    :size="18"
                    :class="
                      entry.flatIndex === activeIndex || entry.item.isActive
                        ? 'text-accent'
                        : 'text-ink-muted'
                    "
                  />
                  <div class="min-w-0">
                    <div class="truncate text-sm font-medium text-ink">
                      {{ entry.item.title }}
                    </div>
                    <div
                      v-if="entry.item.subtitle"
                      class="truncate text-xs text-ink-muted"
                    >
                      {{ entry.item.subtitle }}
                    </div>
                  </div>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                  <span
                    v-if="entry.item.isActive"
                    class="rounded-full bg-status-soft px-2.5 py-0.5 font-mono text-xs font-medium text-status"
                  >
                    {{ copy.command.activeBadge }}
                  </span>
                  <span
                    v-if="entry.item.badge"
                    class="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-xs text-ink-muted"
                  >
                    {{ entry.item.badge }}
                  </span>
                  <AppIcon
                    v-if="entry.flatIndex === activeIndex"
                    name="key-return"
                    :active="true"
                    :size="14"
                    class="text-accent"
                  />
                </div>
              </button>
            </div>
          </div>

          <div
            v-else
            class="px-6 py-10 text-center"
          >
            <p class="text-sm font-medium text-ink">
              {{ copy.command.emptyPrefix }} "{{ query }}"
            </p>
            <p class="mt-1 text-xs text-ink-muted">
              {{ copy.command.emptyHint }}
            </p>
            <button
              type="button"
              class="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-line-strong bg-surface-sunken px-3.5 py-2 text-xs font-medium text-ink hover:border-accent sm:min-h-0 sm:px-3 sm:py-1.5"
              @click="query = ''"
            >
              {{ copy.command.resetSearch }}
            </button>
          </div>

          <div class="flex items-center justify-between border-t border-line bg-surface-sunken/70 px-4 py-2.5 font-mono text-xs text-ink-muted">
            <span>{{ copy.command.navHint }}</span>
            <span
              aria-live="polite"
              aria-atomic="true"
            >{{ filteredList.length }} {{ copy.command.countSuffix }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

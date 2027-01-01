<script setup lang="ts">
import type { AppIconName } from '~~/shared/types/icons'

const props = defineProps<{
  open: boolean
  currentIcon: AppIconName
  itemLabel: string
  suggestedIcon: AppIconName
}>()

const emit = defineEmits<{
  close: []
  select: [icon: AppIconName]
}>()

const modalPanelRef = ref<HTMLElement | null>(null)

useFocusTrap(modalPanelRef, () => props.open, {
  onEscape: () => emit('close'),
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
        v-if="props.open"
        class="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="`Pilih Ikon untuk ${props.itemLabel}`"
        @click.self="emit('close')"
      >
        <div
          ref="modalPanelRef"
          class="flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-line-strong bg-surface shadow-2xl sm:max-w-lg sm:rounded-2xl sm:border"
        >
          <div class="border-b border-line px-5 pt-3 pb-4 sm:pt-5">
            <div
              aria-hidden="true"
              class="mx-auto mb-3 h-1.5 w-11 rounded-full bg-line-strong sm:hidden"
            />
            <div class="flex items-center justify-between gap-3">
              <div>
                <h2 class="font-display text-2xl font-bold text-ink">
                  Pilih Ikon Stack
                </h2>
                <p class="text-xs text-ink-muted">
                  Untuk <strong class="text-ink">{{ props.itemLabel || 'Teknologi' }}</strong> — otomatis beralih dari line ke filled saat aktif.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup pemilih ikon"
                class="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-line bg-paper text-ink-muted hover:text-ink"
                @click="emit('close')"
              >
                <AppIcon
                  name="x"
                  :size="16"
                />
              </button>
            </div>
          </div>

          <div class="overflow-y-auto p-5">
            <div class="mb-4 flex items-center justify-between gap-2 rounded-xl border border-line bg-surface-sunken px-3.5 py-2.5">
              <div class="flex items-center gap-2 text-xs text-ink-secondary">
                <AppIcon
                  :name="props.suggestedIcon"
                  :active="true"
                  :size="16"
                  class="text-accent"
                />
                <span>Saran otomatis: <strong class="font-mono text-ink">{{ props.suggestedIcon }}</strong></span>
              </div>
              <button
                type="button"
                class="cursor-pointer rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink hover:border-line-strong"
                @click="emit('select', props.suggestedIcon)"
              >
                Pakai Otomatis
              </button>
            </div>

            <div class="grid grid-cols-3 gap-2 sm:grid-cols-4">
              <button
                v-for="option in CURATED_STACK_ICONS"
                :key="option.id"
                type="button"
                class="flex min-h-[68px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border p-2.5 text-center transition-colors"
                :class="
                  props.currentIcon === option.id
                    ? 'border-accent bg-accent-soft text-accent-ink'
                    : 'border-line bg-paper text-ink-secondary hover:border-line-strong hover:text-ink'
                "
                @click="emit('select', option.id)"
              >
                <AppIcon
                  :name="option.id"
                  :active="props.currentIcon === option.id"
                  :size="20"
                  :class="props.currentIcon === option.id ? 'text-accent' : 'text-ink-muted'"
                />
                <span class="text-[11px] font-medium leading-tight">
                  {{ option.label }}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
    dot?: boolean
  }>(),
  {
    tone: 'neutral',
    dot: false,
  },
)

const toneClasses = computed(() => {
  switch (props.tone) {
    case 'accent':
      return 'bg-accent-soft text-accent-ink'
    case 'success':
      return 'bg-status-soft text-status'
    case 'warning':
      return 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
    case 'danger':
      return 'bg-danger/10 text-danger'
    default:
      return 'bg-surface-sunken text-ink-secondary border border-line'
  }
})

const dotColor = computed(() => {
  switch (props.tone) {
    case 'accent':
      return 'bg-accent'
    case 'success':
      return 'bg-status'
    case 'warning':
      return 'bg-amber-500'
    case 'danger':
      return 'bg-danger'
    default:
      return 'bg-ink-muted'
  }
})
</script>

<template>
  <span
    class="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
    :class="toneClasses"
  >
    <span
      v-if="props.dot"
      class="size-1.5 rounded-full"
      :class="dotColor"
    />
    <slot />
  </span>
</template>

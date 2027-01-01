<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'default' | 'sunken' | 'accent' | 'accent-soft'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    interactive?: boolean
  }>(),
  {
    variant: 'default',
    padding: 'md',
    interactive: false,
  },
)

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'sunken':
      return 'border border-line bg-surface-sunken text-ink'
    case 'accent':
      return 'border border-accent bg-accent text-white dark:text-[#0b0f19]'
    case 'accent-soft':
      return 'border border-accent/25 bg-accent-soft text-ink'
    default:
      return 'border border-line bg-surface text-ink'
  }
})

const paddingClasses = computed(() => {
  switch (props.padding) {
    case 'none':
      return ''
    case 'sm':
      return 'p-4'
    case 'lg':
      return 'p-6 sm:p-8'
    default:
      return 'p-5'
  }
})
</script>

<template>
  <div
    class="rounded-2xl"
    :class="[
      variantClasses,
      paddingClasses,
      props.interactive ? 'transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-line-strong' : '',
    ]"
  >
    <slot />
  </div>
</template>

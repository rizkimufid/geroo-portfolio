<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    to?: string
    href?: string
    target?: string
    rel?: string
    disabled?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    to: undefined,
    href: undefined,
    target: undefined,
    rel: undefined,
    disabled: false,
    block: false,
  },
)

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-accent text-white hover:opacity-90 dark:text-[#0b0f19]'
    case 'secondary':
      return 'border border-line bg-surface text-ink-secondary hover:border-line-strong hover:bg-surface-sunken hover:text-ink'
    case 'outline':
      return 'border border-line-strong bg-transparent text-ink hover:border-ink'
    case 'ghost':
      return 'bg-transparent text-ink-secondary hover:bg-surface-sunken hover:text-ink'
    case 'danger':
      return 'border border-line bg-surface text-ink-muted hover:border-danger/40 hover:bg-danger/10 hover:text-danger'
    default:
      return ''
  }
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'h-8 px-3.5 text-xs gap-1.5'
    case 'lg':
      return 'min-h-[48px] px-6 py-3 text-sm gap-2'
    default:
      return 'h-10 px-4 text-sm gap-2'
  }
})

const classes = computed(() => [
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-45',
  variantClasses.value,
  sizeClasses.value,
  props.block ? 'w-full' : '',
])
</script>

<template>
  <NuxtLink
    v-if="props.to"
    :to="props.to"
    :class="classes"
  >
    <slot />
  </NuxtLink>

  <a
    v-else-if="props.href"
    :href="props.href"
    :target="props.target"
    :rel="props.rel"
    :class="classes"
  >
    <slot />
  </a>

  <button
    v-else
    :type="props.type"
    :disabled="props.disabled"
    :class="classes"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { AppIconName, AppIconWeight } from '~~/shared/types/icons'

const props = withDefaults(
  defineProps<{
    name: AppIconName
    active?: boolean
    size?: number
    weight?: AppIconWeight
  }>(),
  {
    active: false,
    size: 18,
    weight: undefined,
  },
)

const iconComponent = computed(() => resolvePhosphorIcon(props.name))

const resolvedWeight = computed<AppIconWeight>(
  () => props.weight ?? (props.active ? 'fill' : 'regular'),
)
</script>

<template>
  <component
    :is="iconComponent"
    :size="props.size"
    :weight="resolvedWeight"
    aria-hidden="true"
    class="shrink-0 transition-transform duration-200 ease-expo"
    :class="props.active ? 'scale-105' : 'scale-100'"
  />
</template>

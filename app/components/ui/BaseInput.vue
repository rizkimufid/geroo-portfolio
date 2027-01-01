<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    id?: string
    label?: string
    type?: string
    placeholder?: string
    autocomplete?: string
    error?: string
    size?: 'sm' | 'md'
    maxlength?: number | string
    disabled?: boolean
  }>(),
  {
    id: undefined,
    label: undefined,
    type: 'text',
    placeholder: undefined,
    autocomplete: undefined,
    error: undefined,
    size: 'md',
    maxlength: undefined,
    disabled: false,
  },
)

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{
  blur: [event: FocusEvent]
}>()

const fallbackId = useId()
const inputId = computed(() => props.id ?? fallbackId)
</script>

<template>
  <div class="space-y-1.5">
    <label
      v-if="props.label"
      :for="inputId"
      class="block text-xs font-medium text-ink-secondary"
    >
      {{ props.label }}
    </label>
    <input
      :id="inputId"
      v-model="model"
      :type="props.type"
      :placeholder="props.placeholder"
      :autocomplete="props.autocomplete"
      :maxlength="props.maxlength"
      :disabled="props.disabled"
      :aria-invalid="Boolean(props.error)"
      class="w-full rounded-xl border bg-surface px-3.5 text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:outline-none disabled:opacity-50"
      :class="[
        props.size === 'sm' ? 'h-8 text-xs' : 'h-10 text-sm',
        props.error ? 'border-danger' : 'border-line',
      ]"
      @blur="emit('blur', $event)"
    >
    <p
      v-if="props.error"
      class="text-xs font-medium text-danger"
    >
      {{ props.error }}
    </p>
  </div>
</template>

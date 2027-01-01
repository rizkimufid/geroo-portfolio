<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    id?: string
    label?: string
    rows?: number
    placeholder?: string
    error?: string
    disabled?: boolean
  }>(),
  {
    id: undefined,
    label: undefined,
    rows: 3,
    placeholder: undefined,
    error: undefined,
    disabled: false,
  },
)

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{
  blur: [event: FocusEvent]
}>()

const fallbackId = useId()
const textareaId = computed(() => props.id ?? fallbackId)
</script>

<template>
  <div class="space-y-1.5">
    <label
      v-if="props.label"
      :for="textareaId"
      class="block text-xs font-medium text-ink-secondary"
    >
      {{ props.label }}
    </label>
    <textarea
      :id="textareaId"
      v-model="model"
      :rows="props.rows"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :aria-invalid="Boolean(props.error)"
      class="w-full resize-y rounded-xl border bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:outline-none disabled:opacity-50"
      :class="props.error ? 'border-danger' : 'border-line'"
      @blur="emit('blur', $event)"
    />
    <p
      v-if="props.error"
      class="text-xs font-medium text-danger"
    >
      {{ props.error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'

const props = defineProps<{
  draft: EditablePortfolioDraft
}>()

const emit = defineEmits<{
  addStack: []
  removeStack: [index: number]
  openIconPicker: [index: number]
  autoSuggestIcon: [index: number]
}>()
</script>

<template>
  <BaseCard class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
      <div>
        <h2 class="text-sm font-semibold text-ink">
          Daftar Teknologi ({{ props.draft.stackItems.length }})
        </h2>
        <p class="text-xs text-ink-muted">
          Klik ikon di sebelah kiri untuk memilih ikon Phosphor atau gunakan Auto.
        </p>
      </div>

      <BaseButton
        size="sm"
        @click="emit('addStack')"
      >
        <AppIcon
          name="plus"
          :size="13"
        />
        <span>Tambah Teknologi</span>
      </BaseButton>
    </div>

    <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
      <BaseCard
        v-for="(item, idx) in props.draft.stackItems"
        :key="`${item.id}-${idx}`"
        variant="sunken"
        padding="sm"
        class="space-y-2.5"
      >
        <div class="flex items-center gap-2">
          <button
            type="button"
            :title="`Ubah ikon (${item.icon})`"
            :aria-label="`Ubah ikon untuk ${item.name}`"
            class="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-surface text-accent transition-colors hover:border-accent"
            @click="emit('openIconPicker', idx)"
          >
            <AppIcon
              :name="item.icon"
              :active="true"
              :size="16"
            />
          </button>

          <BaseInput
            v-model="item.name"
            placeholder="Nama Teknologi"
            class="min-w-0 flex-1"
          />

          <select
            v-model="item.layer"
            aria-label="Layer teknologi"
            class="h-10 rounded-xl border border-line bg-surface px-2.5 text-xs text-ink focus:border-accent focus:outline-none"
          >
            <option value="frontend">
              Frontend
            </option>
            <option value="backend">
              Backend
            </option>
            <option value="infra">
              Tooling
            </option>
          </select>

          <BaseButton
            variant="danger"
            size="sm"
            aria-label="Hapus teknologi"
            class="size-10 !px-0"
            @click="emit('removeStack', idx)"
          >
            <AppIcon
              name="trash"
              :size="14"
            />
          </BaseButton>
        </div>

        <div class="flex items-center gap-2">
          <BaseInput
            v-model="item.role"
            size="sm"
            placeholder="Peran utama teknologi ini..."
            class="min-w-0 flex-1"
          />
          <BaseButton
            variant="secondary"
            size="sm"
            @click="emit('autoSuggestIcon', idx)"
          >
            Auto ikon
          </BaseButton>
        </div>
      </BaseCard>
    </div>
  </BaseCard>
</template>

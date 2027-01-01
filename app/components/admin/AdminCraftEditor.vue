<script setup lang="ts">
import type { EditablePortfolioDraft } from '~/composables/admin/useCmsEditor'
import { APP_ICON_NAMES } from '~~/shared/types/icons'

const props = defineProps<{
  draft: EditablePortfolioDraft
}>()

const emit = defineEmits<{
  addPrinciple: []
  removePrinciple: [index: number]
  addEducation: []
  removeEducation: [index: number]
}>()
</script>

<template>
  <div class="space-y-5">
    <BaseCard class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div>
          <h2 class="text-sm font-semibold text-ink">
            Prinsip Kerja ({{ props.draft.principles.length }})
          </h2>
          <p class="text-xs text-ink-muted">
            Ditampilkan pada bagian Cara Kerja di halaman utama.
          </p>
        </div>

        <BaseButton
          size="sm"
          @click="emit('addPrinciple')"
        >
          <AppIcon
            name="plus"
            :size="13"
          />
          <span>Tambah Prinsip</span>
        </BaseButton>
      </div>

      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <BaseCard
          v-for="(item, idx) in props.draft.principles"
          :key="`${item.index}-${idx}`"
          variant="sunken"
          padding="sm"
          class="space-y-3"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-2 text-xs font-semibold text-ink">
              <span class="inline-flex size-6 items-center justify-center rounded-full border border-line bg-surface text-ink-muted">
                {{ idx + 1 }}
              </span>
              <AppIcon
                :name="item.icon"
                :size="15"
                class="text-accent"
              />
            </span>

            <div class="flex items-center gap-2">
              <select
                v-model="item.icon"
                aria-label="Ikon prinsip"
                class="h-8 rounded-xl border border-line bg-surface px-2.5 text-xs text-ink focus:border-accent focus:outline-none"
              >
                <option
                  v-for="iconName in APP_ICON_NAMES"
                  :key="iconName"
                  :value="iconName"
                >
                  {{ iconName }}
                </option>
              </select>

              <BaseButton
                v-if="props.draft.principles.length > 1"
                variant="danger"
                size="sm"
                aria-label="Hapus prinsip"
                class="size-8 !px-0"
                @click="emit('removePrinciple', idx)"
              >
                <AppIcon
                  name="trash"
                  :size="13"
                />
              </BaseButton>
            </div>
          </div>

          <BaseInput
            v-model="item.title"
            label="Judul"
          />
          <BaseTextarea
            v-model="item.description"
            label="Deskripsi"
            :rows="2"
          />
        </BaseCard>
      </div>
    </BaseCard>

    <BaseCard class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div>
          <h2 class="text-sm font-semibold text-ink">
            Pendidikan &amp; Organisasi ({{ props.draft.education.length }})
          </h2>
          <p class="text-xs text-ink-muted">
            Tampil pada bagian Pendidikan &amp; Komunitas di halaman utama.
          </p>
        </div>

        <BaseButton
          size="sm"
          @click="emit('addEducation')"
        >
          <AppIcon
            name="plus"
            :size="13"
          />
          <span>Tambah Entri</span>
        </BaseButton>
      </div>

      <div class="space-y-3">
        <BaseCard
          v-for="(edu, idx) in props.draft.education"
          :key="idx"
          variant="sunken"
          padding="sm"
          class="space-y-3"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="truncate text-xs font-semibold text-ink">
              {{ edu.degree || `Entri #${idx + 1}` }}
            </span>

            <BaseButton
              v-if="props.draft.education.length > 1"
              variant="danger"
              size="sm"
              @click="emit('removeEducation', idx)"
            >
              <AppIcon
                name="trash"
                :size="13"
              />
              <span>Hapus</span>
            </BaseButton>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <BaseInput
              v-model="edu.degree"
              label="Gelar / Peran"
            />
            <BaseInput
              v-model="edu.period"
              label="Periode"
            />
          </div>

          <BaseInput
            v-model="edu.institution"
            label="Institusi / Organisasi"
          />
          <BaseInput
            v-model="edu.detail"
            label="Detail Singkat"
          />
        </BaseCard>
      </div>
    </BaseCard>
  </div>
</template>

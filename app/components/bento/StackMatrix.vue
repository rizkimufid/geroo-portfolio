<script setup lang="ts">
const { stackLayers } = usePortfolioData()
const {
  activeLayer,
  visibleStackItems,
  setLayer,
} = useStackFilter()
const { copy } = useLocale()
</script>

<template>
  <section
    id="stack"
    aria-labelledby="stack-heading"
    class="scroll-mt-24 space-y-6"
  >
    <div class="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-end">
      <div class="space-y-1.5">
        <div class="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {{ copy.stack.eyebrow }}
        </div>
        <h2
          id="stack-heading"
          class="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
        >
          {{ copy.stack.heading }}
        </h2>
      </div>

      <div
        role="group"
        aria-label="Filter lapisan stack"
        class="flex flex-wrap items-center gap-1.5"
      >
        <button
          v-for="layer in stackLayers"
          :key="layer.id"
          type="button"
          :aria-pressed="activeLayer === layer.id"
          class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:min-h-[38px] sm:text-sm"
          :class="
            activeLayer === layer.id
              ? 'border-ink bg-ink text-surface'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          "
          @click="setLayer(layer.id)"
        >
          <AppIcon
            :name="layer.icon"
            :active="activeLayer === layer.id"
            :size="15"
            :class="activeLayer === layer.id ? 'text-accent-soft' : 'text-ink-faint'"
          />
          <span>{{ layer.id === 'all' ? copy.stack.allShort : layer.shortLabel }}</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="item in visibleStackItems"
        :key="item.id"
        class="flex items-start gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
      >
        <div class="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-sunken text-accent">
          <AppIcon
            :name="item.icon"
            :active="Boolean(item.highlight)"
            :size="18"
          />
        </div>

        <div class="min-w-0 space-y-0.5">
          <div class="flex items-center gap-1.5">
            <span class="truncate text-sm font-semibold text-ink">
              {{ item.name }}
            </span>
          </div>
          <p class="text-xs leading-snug text-ink-muted">
            {{ item.role }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

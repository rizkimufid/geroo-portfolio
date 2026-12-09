<script setup lang="ts">
const { principles } = usePortfolioData()
const { copy } = useLocale()
</script>

<template>
  <section
    aria-label="Prinsip Kerja Engineering"
    class="space-y-4"
  >
    <div class="flex items-baseline justify-between gap-2">
      <span class="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
        {{ copy.principles.heading }}
      </span>
    </div>

    <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      <article
        v-for="item in principles"
        :key="item.index"
        class="rounded-2xl border border-line bg-surface p-5"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="font-serif text-lg italic text-accent">
            {{ item.index }}.
          </span>
          <AppIcon
            :name="item.icon"
            :size="17"
            class="text-ink-muted"
          />
        </div>

        <h3 class="mt-2.5 text-sm font-semibold text-ink">
          {{ item.title }}
        </h3>
        <p class="mt-1.5 text-xs leading-[1.6] text-ink-muted">
          {{ item.description }}
        </p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const { projects } = usePortfolioData()
const { copy } = useLocale()

const stats = computed(() => [
  { value: '+80%', label: copy.value.proof.kpiLabel },
  { value: '+10%', label: copy.value.proof.efficiencyLabel },
  { value: '3', label: copy.value.proof.frameworksLabel },
  { value: String(projects.value.length), label: copy.value.proof.systemsLabel },
])
</script>

<template>
  <section
    aria-label="Ringkasan dampak"
    class="border-y border-line bg-surface-sunken/70"
  >
    <div
      data-gsap-stagger
      class="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-line px-5 sm:px-8 lg:grid-cols-4 lg:divide-y-0"
    >
      <div
        v-for="stat in stats"
        :key="stat.label"
        data-gsap-item
        class="px-4 py-7 text-center sm:py-8 lg:px-6"
      >
        <div
          :data-gsap-count="stat.value"
          class="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink tabular-nums sm:text-4xl"
        >
          {{ stat.value }}
        </div>
        <p class="mt-1.5 text-xs font-medium text-ink-muted sm:text-sm">
          {{ stat.label }}
        </p>
      </div>
    </div>
  </section>
</template>

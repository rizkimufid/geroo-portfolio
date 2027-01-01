<script setup lang="ts">
const { stackItems } = usePortfolioData()
const { copy } = useLocale()
const { navigateToSection } = useActiveSection()
const { resetCategory } = useProjectFilter()

const groups = computed(() => [
  {
    id: 'frontend',
    label: copy.value.stackSnapshot.frontendLabel,
    items: stackItems.value.filter(item => item.layer === 'frontend'),
  },
  {
    id: 'backend',
    label: copy.value.stackSnapshot.backendLabel,
    items: stackItems.value.filter(item => item.layer === 'backend'),
  },
  {
    id: 'infra',
    label: copy.value.stackSnapshot.infraLabel,
    items: stackItems.value.filter(item => item.layer === 'infra'),
  },
])

function jumpToWorks() {
  resetCategory()
  navigateToSection('projects')
}
</script>

<template>
  <section
    id="stack"
    aria-labelledby="stack-snapshot-heading"
    class="scroll-mt-20 py-16 sm:py-20"
  >
    <div class="mx-auto max-w-6xl space-y-10 px-5 sm:px-8">
      <div
        data-gsap-reveal="up"
        class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
      >
        <div class="space-y-2">
          <p class="text-sm font-semibold text-accent">
            {{ copy.stackSnapshot.eyebrow }}
          </p>
          <h2
            id="stack-snapshot-heading"
            class="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-4xl"
          >
            {{ copy.stackSnapshot.heading }}
          </h2>
        </div>
        <p class="text-xs font-medium text-ink-muted">
          {{ copy.stackSnapshot.hint }}
        </p>
      </div>

      <div
        data-gsap-stagger
        class="grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        <BaseCard
          v-for="group in groups"
          :key="group.id"
          data-gsap-item
          class="space-y-4"
        >
          <h3 class="border-b border-line pb-3 text-xs font-bold uppercase tracking-wider text-ink-muted">
            {{ group.label }}
          </h3>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="tech in group.items"
              :key="tech.id"
              type="button"
              class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface-sunken px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:bg-accent-soft hover:text-accent-ink"
              @click="jumpToWorks"
            >
              <AppIcon
                :name="tech.icon"
                :size="13"
                class="text-accent"
              />
              <span>{{ tech.name }}</span>
            </button>
          </div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

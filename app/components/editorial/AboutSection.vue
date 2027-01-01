<script setup lang="ts">
const { profile, personal, education } = usePortfolioData()
const { copy } = useLocale()

const credentialSummary = computed(() =>
  education.value
    .slice(0, 2)
    .map(item => item.degree)
    .join(' · '),
)
</script>

<template>
  <section
    id="about"
    aria-labelledby="about-teaser-heading"
    class="scroll-mt-20 border-t border-line py-14 sm:py-16"
  >
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <BaseCard
        data-gsap-reveal="scale"
        variant="sunken"
        padding="lg"
        class="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
      >
        <div class="flex items-center gap-5">
          <div class="size-16 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface sm:size-20">
            <img
              v-if="personal.portraitUrl"
              :src="personal.portraitUrl"
              :alt="personal.portraitAlt || profile.name"
              loading="lazy"
              class="size-full object-cover"
            >
            <div
              v-else
              class="flex size-full items-center justify-center bg-accent-soft font-display text-xl font-extrabold text-accent sm:text-2xl"
            >
              {{ profile.monogram }}
            </div>
          </div>

          <div class="space-y-1.5">
            <p class="text-xs font-semibold text-accent">
              {{ copy.about.teaserLabel }}
            </p>
            <h2
              id="about-teaser-heading"
              class="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl"
            >
              {{ copy.about.teaserHeading }}
            </h2>
            <p
              v-if="credentialSummary"
              class="text-xs font-medium text-ink-muted sm:text-sm"
            >
              {{ credentialSummary }}
            </p>
          </div>
        </div>

        <BaseButton
          to="/about"
          variant="primary"
          size="lg"
          class="shrink-0"
        >
          <span>{{ copy.about.teaserCta }}</span>
          <AppIcon
            name="arrow-right"
            :size="16"
          />
        </BaseButton>
      </BaseCard>
    </div>
  </section>
</template>

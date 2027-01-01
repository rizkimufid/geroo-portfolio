<script setup lang="ts">
const { profile } = usePortfolioData()
const { copy, locale } = useLocale()

usePortfolioSeo(undefined, 'articles')
useGsapMotion()
</script>

<template>
  <article class="pb-20 sm:pb-28">
    <!-- Editorial Hero Band -->
    <header class="border-b border-line bg-surface-sunken py-12 sm:py-20">
      <div class="mx-auto max-w-6xl space-y-8 px-5 sm:px-8">
        <BaseButton
          to="/"
          variant="secondary"
          size="sm"
        >
          <AppIcon
            name="arrow-left"
            :size="14"
          />
          <span>{{ copy.about.backHome }}</span>
        </BaseButton>

        <div class="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div
            data-gsap-hero
            class="space-y-6 lg:col-span-8"
          >
            <div class="flex flex-wrap items-center gap-2.5">
              <BaseBadge
                tone="accent"
                dot
              >
                {{ copy.articles.statusBadge }}
              </BaseBadge>
              <BaseBadge tone="neutral">
                {{ copy.articles.eyebrow }}
              </BaseBadge>
            </div>

            <h1 class="font-display text-[clamp(2.5rem,5.6vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.04em] text-ink">
              {{ copy.articles.heading }}
            </h1>

            <p class="max-w-[58ch] text-base leading-[1.75] text-ink-secondary sm:text-xl">
              {{ copy.articles.intro }}
            </p>
          </div>

          <!-- Editorial Notebook Frame -->
          <div
            data-gsap-hero-visual
            class="lg:col-span-4"
          >
            <div class="rounded-3xl border border-line bg-surface p-6 shadow-[0_14px_38px_rgba(23,23,23,0.05)]">
              <div class="flex items-center justify-between border-b border-line pb-3">
                <span class="inline-flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                  <AppIcon
                    name="book-open-text"
                    :active="true"
                    :size="18"
                  />
                </span>
                <span class="text-xs font-semibold text-ink-muted tabular-nums">
                  {{ copy.articles.draftTopics.length }} {{ locale === 'id' ? 'draf topik' : 'draft topics' }}
                </span>
              </div>

              <div class="mt-4 space-y-2.5">
                <p class="font-display text-sm font-bold text-ink">
                  {{ locale === 'id' ? 'Prinsip menulis saya' : 'Writing notes' }}
                </p>
                <p class="text-xs leading-relaxed text-ink-secondary">
                  {{
                    locale === 'id'
                      ? 'Pendek, jujur, berdasarkan pengalaman langsung saat membangun UI dan sistem web — tanpa teori bertele-tele.'
                      : 'Short, honest field notes based on real lessons from building interfaces and web systems.'
                  }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-6xl space-y-16 px-5 pt-14 sm:px-8 sm:pt-20">
      <!-- Planned Starter Drafts -->
      <section class="space-y-8">
        <div
          data-gsap-reveal="up"
          class="space-y-2"
        >
          <p class="text-xs font-bold tracking-[0.12em] uppercase text-accent">
            {{ copy.articles.roadmapLabel }}
          </p>
          <h2 class="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-ink sm:text-4xl">
            {{ copy.articles.roadmapHeading }}
          </h2>
        </div>

        <div
          data-gsap-stagger
          class="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          <article
            v-for="topic in copy.articles.draftTopics"
            :key="topic.index"
            data-gsap-item
            class="flex flex-col justify-between gap-6 rounded-3xl border border-dashed border-line-strong bg-surface p-6 transition-all duration-200 ease-expo hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_14px_34px_rgba(29,78,216,0.06)] sm:p-7"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex size-8 items-center justify-center rounded-xl bg-accent-soft font-display text-xs font-extrabold text-accent-ink tabular-nums">
                  {{ topic.index }}
                </span>
                <BaseBadge tone="neutral">
                  {{ copy.articles.draftLabel }}
                </BaseBadge>
              </div>

              <div class="space-y-2">
                <p class="text-xs font-semibold text-accent">
                  {{ topic.category }}
                </p>
                <h3 class="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-ink">
                  {{ topic.title }}
                </h3>
                <p class="text-sm leading-relaxed text-ink-secondary">
                  {{ topic.summary }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-2 border-t border-line pt-4 text-xs font-semibold text-ink-muted">
              <AppIcon
                name="pencil-simple"
                :size="14"
                class="text-accent"
              />
              <span>{{ locale === 'id' ? 'Sedang dirancang' : 'In outline' }}</span>
            </div>
          </article>
        </div>
      </section>

      <!-- Closing Invitation Card -->
      <BaseCard
        data-gsap-reveal="scale"
        variant="accent-soft"
        padding="lg"
        class="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
      >
        <div class="space-y-1.5">
          <h2 class="font-display text-2xl font-bold tracking-tight text-ink">
            {{ copy.articles.ctaHeading }}
          </h2>
          <p class="max-w-[52ch] text-sm text-ink-secondary">
            {{ copy.articles.ctaDescription }} — {{ profile.name }}.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <BaseButton
            to="/#projects"
            variant="primary"
          >
            <span>{{ copy.hero.exploreCaseStudies }}</span>
            <AppIcon
              name="arrow-right"
              :size="15"
            />
          </BaseButton>
          <BaseButton
            to="/about"
            variant="secondary"
          >
            <span>{{ copy.articles.readAbout }}</span>
          </BaseButton>
        </div>
      </BaseCard>
    </div>
  </article>
</template>

<script setup lang="ts">
const { locale } = useLocale()

interface RibbonItem {
  label: string
  kind: 'display' | 'pill'
}

const sectionLabel = computed(() =>
  locale.value === 'id'
    ? 'Fokus keahlian dan teknologi inti'
    : 'Core engineering focus and stack',
)

const ribbonItems = computed<RibbonItem[]>(() =>
  locale.value === 'id'
    ? [
        { label: 'Arsitektur Frontend', kind: 'display' },
        { label: 'Vue & Nuxt', kind: 'pill' },
        { label: 'Mikro-Frontend', kind: 'display' },
        { label: 'TypeScript', kind: 'pill' },
        { label: 'Antarmuka Cepat', kind: 'display' },
        { label: 'React', kind: 'pill' },
        { label: 'Sistem Skala Besar', kind: 'display' },
        { label: 'Node.js', kind: 'pill' },
        { label: 'Sistem Desain & Motion', kind: 'display' },
      ]
    : [
        { label: 'Frontend Architecture', kind: 'display' },
        { label: 'Vue & Nuxt', kind: 'pill' },
        { label: 'Micro-Frontends', kind: 'display' },
        { label: 'TypeScript', kind: 'pill' },
        { label: 'Fast Interfaces', kind: 'display' },
        { label: 'React', kind: 'pill' },
        { label: 'Scalable Systems', kind: 'display' },
        { label: 'Node.js', kind: 'pill' },
        { label: 'Design & Motion Systems', kind: 'display' },
      ],
)
</script>

<template>
  <section
    :aria-label="sectionLabel"
    class="kinetic-ribbon relative overflow-x-clip border-b border-line bg-paper py-3.5 select-none sm:py-4"
  >
    <div class="kinetic-ribbon-mask overflow-x-clip">
      <div class="kinetic-ribbon-track flex w-max items-center will-change-transform">
        <!-- First half: primary canonical copy + 2 clones to span >= 2560px viewports seamlessly -->
        <div class="kinetic-ribbon-half flex shrink-0 items-center">
          <div
            v-for="copyIdx in 3"
            :key="`primary-copy-${copyIdx}`"
            :aria-hidden="copyIdx > 1 ? 'true' : undefined"
            :class="copyIdx > 1 ? 'kinetic-ribbon-clone' : undefined"
            class="kinetic-ribbon-group flex shrink-0 items-center"
          >
            <div
              v-for="(item, idx) in ribbonItems"
              :key="`a-${copyIdx}-${idx}`"
              class="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
            >
              <span
                v-if="item.kind === 'display'"
                class="font-display text-sm font-bold tracking-[-0.02em] whitespace-nowrap text-ink sm:text-[15px]"
              >
                {{ item.label }}
              </span>
              <span
                v-else
                class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-sans text-xs font-semibold whitespace-nowrap text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  class="size-1.5 shrink-0 rounded-full bg-accent"
                />
                {{ item.label }}
              </span>

              <span
                aria-hidden="true"
                class="kinetic-ribbon-sep h-3.5 w-px shrink-0 bg-line-strong"
              />
            </div>
          </div>
        </div>

        <!-- Second identical half for seamless -50% CSS loop -->
        <div
          aria-hidden="true"
          class="kinetic-ribbon-half kinetic-ribbon-clone flex shrink-0 items-center"
        >
          <div
            v-for="copyIdx in 3"
            :key="`clone-copy-${copyIdx}`"
            class="kinetic-ribbon-group flex shrink-0 items-center"
          >
            <div
              v-for="(item, idx) in ribbonItems"
              :key="`b-${copyIdx}-${idx}`"
              class="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
            >
              <span
                v-if="item.kind === 'display'"
                class="font-display text-sm font-bold tracking-[-0.02em] whitespace-nowrap text-ink sm:text-[15px]"
              >
                {{ item.label }}
              </span>
              <span
                v-else
                class="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-sans text-xs font-semibold whitespace-nowrap text-ink-secondary"
              >
                <span class="size-1.5 shrink-0 rounded-full bg-accent" />
                {{ item.label }}
              </span>

              <span class="kinetic-ribbon-sep h-3.5 w-px shrink-0 bg-line-strong" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kinetic-ribbon-mask {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%);
}

.kinetic-ribbon-track {
  animation: kinetic-ribbon-scroll 52s linear infinite;
}

.kinetic-ribbon:hover .kinetic-ribbon-track {
  animation-play-state: paused;
}

@keyframes kinetic-ribbon-scroll {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kinetic-ribbon-mask {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .kinetic-ribbon-clone {
    display: none !important;
  }

  .kinetic-ribbon-track {
    width: 100%;
    animation: none !important;
    transform: none !important;
  }

  .kinetic-ribbon-half {
    width: 100%;
    flex-shrink: 1;
    max-width: 72rem;
    margin-inline: auto;
    padding-inline: 1.25rem;
  }

  .kinetic-ribbon-group {
    width: 100%;
    flex-shrink: 1;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 0.625rem;
  }

  .kinetic-ribbon-group > div:last-child .kinetic-ribbon-sep {
    display: none;
  }
}
</style>

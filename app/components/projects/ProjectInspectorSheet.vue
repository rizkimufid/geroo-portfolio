<script setup lang="ts">
const {
  inspectedProject,
  isInspectorOpen,
  activeArchitectureNode,
  closeInspector,
  inspectAdjacent,
  selectArchitectureNode,
} = useProjectInspector()

const { resolveStackItems } = usePortfolioData()

const resolvedStacks = computed(() =>
  inspectedProject.value ? resolveStackItems(inspectedProject.value.stackIds) : [],
)

function onSheetKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeInspector()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onSheetKeydown)
})

onScopeDispose(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onSheetKeydown)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-expo"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-expo"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isInspectorOpen && inspectedProject"
        class="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 backdrop-blur-xs sm:items-stretch sm:justify-end"
        role="dialog"
        aria-modal="true"
        :aria-label="`Inspektur Arsitektur: ${inspectedProject.title}`"
        @click.self="closeInspector"
      >
        <div class="flex max-h-[92dvh] w-full flex-col overflow-y-auto rounded-t-2xl border-t border-line-strong bg-paper shadow-2xl sm:h-full sm:max-h-none sm:max-w-3xl sm:rounded-none sm:border-t-0 sm:border-l">
          <div class="sticky top-0 z-10 border-b border-line bg-paper/95 px-5 pt-2.5 pb-3.5 backdrop-blur-md sm:px-7 sm:py-4">
            <div
              aria-hidden="true"
              class="mx-auto mb-3 h-1.5 w-11 rounded-full bg-line-strong sm:hidden"
            />
            <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <span class="rounded border border-line bg-surface px-2 py-0.5 font-mono text-xs font-semibold text-accent">
                {{ inspectedProject.indexLabel }}
              </span>
              <span class="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {{ inspectedProject.category }}
              </span>
            </div>

            <div class="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Studi kasus sebelumnya"
                class="inline-flex cursor-pointer items-center justify-center rounded-lg border border-line bg-surface p-2 text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                @click="inspectAdjacent('prev')"
              >
                <AppIcon
                  name="arrow-left"
                  :size="16"
                />
              </button>
              <button
                type="button"
                aria-label="Studi kasus berikutnya"
                class="inline-flex cursor-pointer items-center justify-center rounded-lg border border-line bg-surface p-2 text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                @click="inspectAdjacent('next')"
              >
                <AppIcon
                  name="arrow-right"
                  :size="16"
                />
              </button>
              <button
                type="button"
                aria-label="Tutup panel inspektur"
                class="ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                @click="closeInspector"
              >
                <AppIcon
                  name="x"
                  :size="15"
                />
                <span>Tutup</span>
              </button>
            </div>
            </div>
          </div>

          <div class="space-y-8 p-5 sm:p-8">
            <header class="space-y-3">
              <div class="font-mono text-xs text-ink-muted">
                Peran: <strong class="font-semibold text-ink">{{ inspectedProject.role }}</strong> · Tahun {{ inspectedProject.year }}
              </div>
              <h2 class="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                {{ inspectedProject.title }}
              </h2>
              <p class="text-base leading-relaxed text-ink-secondary">
                {{ inspectedProject.tagline }}
              </p>
            </header>

            <ProjectMediaPreview
              v-if="inspectedProject.media"
              :media="inspectedProject.media"
              :title="inspectedProject.title"
            />

            <dl class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div
                v-for="metric in inspectedProject.metrics"
                :key="metric.label"
                class="rounded-xl border border-line bg-surface p-4"
              >
                <dt class="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {{ metric.label }}
                </dt>
                <dd class="mt-1 font-mono text-xl font-semibold text-ink tabular-nums">
                  {{ metric.value }}
                </dd>
                <p class="mt-1 text-xs text-ink-muted">
                  {{ metric.context }}
                </p>
              </div>
            </dl>

            <div class="grid gap-4 sm:grid-cols-2">
              <div class="rounded-xl border border-line bg-surface p-5">
                <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Konteks Masalah
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {{ inspectedProject.problem }}
                </p>
              </div>
              <div class="rounded-xl border border-line bg-surface p-5">
                <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-status">
                  Pendekatan Solusi
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {{ inspectedProject.solution }}
                </p>
              </div>
            </div>

            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Peta Arsitektur Interaktif (Klik Lapisan)
                </h3>
              </div>
              <ArchitectureDiagram
                :nodes="inspectedProject.architecture"
                :active-node-id="activeArchitectureNode?.id"
                @select="selectArchitectureNode"
              />
            </div>

            <div class="space-y-3">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Keputusan Teknis & Trade-Off Kunci
              </h3>
              <div class="space-y-2.5">
                <div
                  v-for="decision in inspectedProject.keyDecisions"
                  :key="decision.title"
                  class="rounded-xl border border-line bg-surface p-4"
                >
                  <div class="flex items-center gap-2 text-sm font-semibold text-ink">
                    <AppIcon
                      name="seal-check"
                      :active="true"
                      :size="16"
                      class="text-accent"
                    />
                    <span>{{ decision.title }}</span>
                  </div>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {{ decision.rationale }}
                  </p>
                </div>
              </div>
            </div>

            <div class="space-y-2.5">
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Tumpukan Teknologi Terpakai
              </h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in resolvedStacks"
                  :key="tech.id"
                  class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary"
                >
                  <AppIcon
                    :name="tech.icon"
                    :active="true"
                    :size="14"
                    class="text-accent"
                  />
                  <span>{{ tech.name }}</span>
                </span>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <NuxtLink
                :to="`/projects/${inspectedProject.slug}`"
                class="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-accent"
              >
                <AppIcon
                  name="arrows-out-simple"
                  :size="16"
                />
                <span>Buka Halaman Studi Kasus Penuh</span>
              </NuxtLink>

              <div class="flex flex-wrap items-center gap-2">
                <a
                  v-if="inspectedProject.liveUrl"
                  :href="inspectedProject.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong"
                >
                  <AppIcon
                    name="globe"
                    :size="16"
                  />
                  <span>Live Preview</span>
                </a>
                <a
                  v-if="inspectedProject.repoUrl"
                  :href="inspectedProject.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong"
                >
                  <AppIcon
                    name="github-logo"
                    :size="16"
                  />
                  <span>Repositori</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

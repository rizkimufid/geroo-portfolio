<script setup lang="ts">
const { openPalette } = useCommandPalette()
const { shortcutLabel } = usePlatformShortcut()
const { locale } = useLocale()
const { runCommand, requestTerminalFocus } = useTerminal()

async function runAndFocus(cmd: string) {
  await runCommand(cmd)
  requestTerminalFocus()
}
</script>

<template>
  <section
    id="playground"
    aria-labelledby="playground-heading"
    class="scroll-mt-20 border-t border-line bg-surface-sunken/55 py-16 sm:py-24"
  >
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
      <!-- Left Intro -->
      <div
        data-reveal
        class="space-y-5 lg:col-span-5"
      >
        <p class="text-sm font-semibold text-accent">
          {{ locale === 'id' ? 'Workbench Interaktif' : 'Interactive Workbench' }}
        </p>
        <h2
          id="playground-heading"
          class="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-4xl"
        >
          {{ locale === 'id' ? 'Lebih suka jelajah lewat perintah?' : 'Prefer exploring by command?' }}
        </h2>
        <p class="max-w-[44ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
          {{ locale === 'id'
            ? 'Gunakan workbench.cli di samping untuk melihat ringkasan profil, daftar proyek, stack, atau langsung melompat ke studi kasus.'
            : 'Use workbench.cli to pull up profile details, shipped projects, stack layers, or jump straight into any case study.' }}
        </p>

        <div class="flex flex-wrap items-center gap-2.5 pt-1">
          <BaseButton
            variant="primary"
            size="md"
            @click="runAndFocus('help')"
          >
            <AppIcon
              name="terminal-window"
              :size="15"
            />
            <span>{{ locale === 'id' ? 'Coba help' : 'Try help' }}</span>
          </BaseButton>

          <BaseButton
            variant="secondary"
            size="md"
            @click="openPalette"
          >
            <AppIcon
              name="magnifying-glass"
              :size="15"
            />
            <span>Command ({{ shortcutLabel }})</span>
          </BaseButton>
        </div>
      </div>

      <!-- Right Live Terminal -->
      <div
        data-reveal
        class="lg:col-span-7"
      >
        <TerminalWidget />
      </div>
    </div>
  </section>
</template>

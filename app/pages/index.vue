<script setup lang="ts">
const { observePageSections } = useActiveSection()

usePortfolioSeo()
observePageSections()
</script>

<template>
  <div class="mx-auto max-w-7xl space-y-16 px-4 pt-8 sm:space-y-20 sm:px-6 sm:pt-12 lg:px-8">
    <section
      id="hero"
      aria-label="Ikhtisar & Workbench"
      class="scroll-mt-24 grid grid-cols-1 gap-5 lg:grid-cols-12"
    >
      <BentoHero />
      <TerminalWidget />
    </section>

    <ProjectBentoSection />

    <StackMatrix />

    <ExperienceTimeline />

    <EngineeringPrinciples />

    <ContactSection />

    <ProjectInspectorSheet />
  </div>
</template>

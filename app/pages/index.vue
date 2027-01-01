<script setup lang="ts">
const { observePageSections } = useActiveSection()
useGsapMotion()
usePortfolioSeo()
observePageSections()
</script>

<template>
  <div>
    <BentoHero />

    <ProofStrip />

    <KineticRibbon />

    <MotionShapeShowcase />

    <ProjectBentoSection />

    <CapabilitiesSection />

    <SectionShapeDivider
      variant="wave"
      from-class="bg-paper"
      to-fill="var(--color-surface-sunken)"
    />

    <ExperienceTimeline />

    <SectionShapeDivider
      variant="arc"
      from-class="bg-surface-sunken"
      to-fill="var(--color-paper)"
    />

    <CoreStackSnapshot />

    <AboutSection />

    <SectionShapeDivider
      variant="notch"
      from-class="bg-paper"
      to-fill="var(--color-accent)"
    />

    <ContactSection />

    <ShapeScrollRail />
  </div>
</template>

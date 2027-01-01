<script setup lang="ts">
import { isReducedMotionPreferred, loadGsapStudio } from '~/utils/gsapCore'

const { profile } = usePortfolioData()
const { isCopied, copyText } = useClipboardCopy()
const { copy, locale } = useLocale()
const {
  form,
  fieldErrors,
  status,
  serverMessage,
  referenceId,
  handleBlur,
  handleFieldInput,
  submitContact,
} = useContactForm()

const emailCopied = computed(() => isCopied('contact-email'))
const sectionRef = ref<HTMLElement | null>(null)
const burstGroupRef = ref<HTMLElement | null>(null)
const clusterRef = ref<SVGSVGElement | null>(null)

let ctx: { revert: () => void } | null = null
let gsapInstance: typeof import('gsap').gsap | null = null

async function handleCopyEmail() {
  await copyText(profile.value.email, 'contact-email')
  if (!gsapInstance || !burstGroupRef.value || isReducedMotionPreferred()) {
    return
  }
  const bits = burstGroupRef.value.querySelectorAll<HTMLElement>('[data-burst-bit]')
  bits.forEach((bit, idx) => {
    const angle = (idx / bits.length) * Math.PI * 2 - Math.PI / 6
    const dist = 36 + (idx % 2) * 14
    gsapInstance?.fromTo(
      bit,
      { x: 0, y: 0, scale: 1.15, opacity: 1, rotation: 0 },
      {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        scale: 0.2,
        opacity: 0,
        rotation: idx % 2 === 0 ? 120 : -120,
        duration: 0.65,
        ease: 'power3.out',
      },
    )
  })
}

async function initContactShapes() {
  if (!import.meta.client || !sectionRef.value || isReducedMotionPreferred()) {
    return
  }
  const studio = await loadGsapStudio()
  if (!studio || !sectionRef.value || !clusterRef.value) {
    return
  }
  const { gsap } = studio
  gsapInstance = gsap

  ctx = gsap.context(() => {
    const pieces = clusterRef.value!.querySelectorAll<SVGElement>('[data-cluster-piece]')
    pieces.forEach((piece, idx) => {
      const startX = idx % 2 === 0 ? -42 : 36
      const startY = idx < 2 ? -28 : 34
      const startRot = idx % 2 === 0 ? -24 : 28
      gsap.fromTo(
        piece,
        { x: startX, y: startY, rotation: startRot, opacity: 0.25, transformOrigin: 'center center' },
        {
          x: 0,
          y: 0,
          rotation: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.value!,
            start: 'top 90%',
            end: 'center 55%',
            scrub: 0.45,
          },
        },
      )
    })
  })
}

onMounted(() => {
  nextTick(() => {
    void initContactShapes()
  })
})

onScopeDispose(() => {
  ctx?.revert()
  ctx = null
  gsapInstance = null
})
</script>

<template>
  <section
    id="contact"
    ref="sectionRef"
    aria-labelledby="contact-heading"
    class="relative overflow-x-clip scroll-mt-20 bg-accent py-16 text-white sm:py-24"
  >
    <!-- Scroll-scrubbed rotating geometric accent -->
    <div
      data-gsap-spin-scrub="-90"
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-24 -left-24 size-[320px] rounded-full border border-dashed border-white/20"
    />

    <!-- Assembling geometric cluster locked in on scroll -->
    <svg
      ref="clusterRef"
      aria-hidden="true"
      viewBox="0 0 220 220"
      class="pointer-events-none absolute -top-8 right-6 hidden size-52 opacity-90 lg:block"
    >
      <path
        data-cluster-piece
        d="M 110 20 A 90 90 0 0 1 200 110 L 110 110 Z"
        fill="rgba(255,255,255,0.14)"
      />
      <rect
        data-cluster-piece
        x="28"
        y="46"
        width="64"
        height="26"
        rx="13"
        fill="rgba(255,255,255,0.2)"
      />
      <rect
        data-cluster-piece
        x="52"
        y="126"
        width="36"
        height="36"
        rx="8"
        transform="rotate(45 70 144)"
        fill="none"
        stroke="rgba(255,255,255,0.38)"
        stroke-width="3"
      />
      <circle
        data-cluster-piece
        cx="144"
        cy="154"
        r="24"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        stroke-width="2.5"
        stroke-dasharray="6 6"
      />
    </svg>
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
      <!-- Bold Asymmetric Left CTA -->
      <div
        data-gsap-reveal="left"
        class="space-y-6 lg:col-span-5"
      >
        <p class="text-sm font-semibold text-white/80">
          {{ locale === 'id' ? 'Kontak' : 'Get in Touch' }}
        </p>
        <h2
          id="contact-heading"
          class="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
        >
          {{ locale === 'id' ? 'Yuk bangun sesuatu yang tajam.' : 'Let’s build something sharp.' }}
        </h2>
        <p class="max-w-[40ch] text-base leading-relaxed text-white/85">
          {{ profile.availabilityNote }}. {{ profile.responseTime }}.
        </p>

        <div class="relative flex flex-wrap items-center gap-3 pt-2">
          <div class="relative inline-flex">
            <span
              ref="burstGroupRef"
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span
                v-for="n in 8"
                :key="n"
                data-burst-bit
                class="absolute size-2.5 opacity-0"
                :class="n % 2 === 0 ? 'rounded-full bg-white' : 'rotate-45 rounded-[2px] bg-white/85'"
              />
            </span>
            <button
              type="button"
              data-gsap-magnetic="0.25"
              class="relative z-10 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-accent transition-opacity hover:opacity-90"
              @click="handleCopyEmail"
            >
              <AppIcon
                :name="emailCopied ? 'check-circle' : 'copy'"
                :active="emailCopied"
                :size="16"
              />
              <span aria-live="polite">
                {{ emailCopied ? copy.contact.copied : profile.email }}
              </span>
            </button>
          </div>
        </div>

        <div class="flex flex-wrap gap-5 pt-2 text-sm font-semibold text-white/85">
          <a
            v-for="social in profile.socials"
            :key="social.id"
            :href="social.href"
            :target="social.href.startsWith('http') ? '_blank' : undefined"
            :rel="social.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <span>{{ social.label }}</span>
            <AppIcon
              name="arrow-up-right"
              :size="14"
            />
          </a>
        </div>
      </div>

      <!-- Crisp Light Contact Form Card -->
      <form
        data-gsap-reveal="right"
        novalidate
        class="space-y-4 rounded-3xl bg-white p-6 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.16)] sm:p-8 lg:col-span-7"
        @submit.prevent="submitContact"
      >
        <div
          aria-hidden="true"
          class="hidden"
        >
          <label for="contact-website-hp">Jangan isi kolom ini</label>
          <input
            id="contact-website-hp"
            v-model="form.website"
            type="text"
            tabindex="-1"
            autocomplete="off"
          >
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              for="contact-name"
              class="block text-xs font-semibold text-ink-secondary"
            >
              {{ copy.contact.formName }}
            </label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              :placeholder="copy.contact.formNamePlaceholder"
              class="mt-1.5 w-full rounded-xl border bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#8a877f] focus:border-[#1d4ed8] focus:outline-none"
              :class="fieldErrors.name ? 'border-[#b91c1c]' : 'border-[#e4e1d9]'"
              @blur="handleBlur('name')"
              @input="handleFieldInput('name')"
            >
            <p
              v-if="fieldErrors.name"
              class="mt-1 text-xs font-medium text-[#b91c1c]"
            >
              {{ fieldErrors.name }}
            </p>
          </div>

          <div>
            <label
              for="contact-email"
              class="block text-xs font-semibold text-ink-secondary"
            >
              {{ copy.contact.formEmail }}
            </label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              :placeholder="copy.contact.formEmailPlaceholder"
              class="mt-1.5 w-full rounded-xl border bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#8a877f] focus:border-[#1d4ed8] focus:outline-none"
              :class="fieldErrors.email ? 'border-[#b91c1c]' : 'border-[#e4e1d9]'"
              @blur="handleBlur('email')"
              @input="handleFieldInput('email')"
            >
            <p
              v-if="fieldErrors.email"
              class="mt-1 text-xs font-medium text-[#b91c1c]"
            >
              {{ fieldErrors.email }}
            </p>
          </div>
        </div>

        <div>
          <label
            for="contact-subject"
            class="block text-xs font-semibold text-ink-secondary"
          >
            {{ copy.contact.formSubject }}
          </label>
          <input
            id="contact-subject"
            v-model="form.subject"
            type="text"
            :placeholder="copy.contact.formSubjectPlaceholder"
            class="mt-1.5 w-full rounded-xl border bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#8a877f] focus:border-[#1d4ed8] focus:outline-none"
            :class="fieldErrors.subject ? 'border-[#b91c1c]' : 'border-[#e4e1d9]'"
            @blur="handleBlur('subject')"
            @input="handleFieldInput('subject')"
          >
          <p
            v-if="fieldErrors.subject"
            class="mt-1 text-xs font-medium text-[#b91c1c]"
          >
            {{ fieldErrors.subject }}
          </p>
        </div>

        <div>
          <label
            for="contact-message"
            class="block text-xs font-semibold text-ink-secondary"
          >
            {{ copy.contact.formMessage }}
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            rows="4"
            :placeholder="copy.contact.formMessagePlaceholder"
            class="mt-1.5 w-full resize-y rounded-xl border bg-[#f6f5f1] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#8a877f] focus:border-[#1d4ed8] focus:outline-none"
            :class="fieldErrors.message ? 'border-[#b91c1c]' : 'border-[#e4e1d9]'"
            @blur="handleBlur('message')"
            @input="handleFieldInput('message')"
          />
          <p
            v-if="fieldErrors.message"
            class="mt-1 text-xs font-medium text-[#b91c1c]"
          >
            {{ fieldErrors.message }}
          </p>
        </div>

        <div
          v-if="serverMessage"
          role="status"
          aria-live="polite"
          class="rounded-xl border p-3.5 text-sm"
          :class="
            status === 'success'
              ? 'border-[#15803d]/30 bg-[#edf7f0] text-[#15803d]'
              : 'border-[#b91c1c]/40 bg-[#fef2f2] text-[#b91c1c]'
          "
        >
          <p class="font-medium">
            {{ serverMessage }}
          </p>
          <p
            v-if="referenceId && status === 'success'"
            class="mt-0.5 text-xs opacity-80"
          >
            Ref ID: {{ referenceId }}
          </p>
        </div>

        <div class="flex justify-end pt-1">
          <button
            type="submit"
            :disabled="status === 'submitting'"
            class="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#171717] px-7 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            <span>{{ status === 'submitting' ? copy.contact.sendingMessage : copy.contact.sendMessage }}</span>
            <AppIcon
              name="arrow-right"
              :size="15"
            />
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
const { profile } = usePortfolioData()
const { isCopied, copyText } = useClipboardCopy()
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
</script>

<template>
  <section
    id="contact"
    aria-labelledby="contact-heading"
    class="scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12"
  >
    <div class="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-5">
      <div class="space-y-4">
        <div class="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          04 / Inisiasi Diskusi
        </div>
        <h2
          id="contact-heading"
          class="font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl"
        >
          Punya tantangan arsitektur atau produk baru untuk dibangun?
        </h2>
        <p class="text-sm leading-relaxed text-ink-secondary sm:text-base">
          {{ profile.availabilityNote }}. Kirim konteks singkat melalui formulir atau salin alamat email langsung.
        </p>
      </div>

      <div class="mt-8 space-y-4">
        <div class="rounded-xl border border-line bg-surface-sunken p-4">
          <div class="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Jalur Komunikasi Utama
          </div>
          <div class="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span class="font-mono text-sm font-semibold text-ink">
              {{ profile.email }}
            </span>

            <button
              type="button"
              class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
              :class="
                emailCopied
                  ? 'border-status bg-status-soft text-status'
                  : 'border-line bg-surface text-ink hover:border-line-strong'
              "
              @click="copyText(profile.email, 'contact-email')"
            >
              <AppIcon
                :name="emailCopied ? 'check-circle' : 'copy'"
                :active="emailCopied"
                :size="15"
              />
              <span aria-live="polite">
                {{ emailCopied ? 'Tersalin' : 'Salin Email' }}
              </span>
            </button>
          </div>
          <p class="mt-2 font-mono text-[11px] text-status">
            {{ profile.responseTime }}
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <a
            v-for="social in profile.socials"
            :key="social.id"
            :href="social.href"
            :target="social.href.startsWith('http') ? '_blank' : undefined"
            :rel="social.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            class="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-sunken/70 px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:bg-surface hover:text-ink"
          >
            <AppIcon
              :name="social.icon"
              :size="16"
              class="text-accent"
            />
            <span>{{ social.label }}</span>
            <span class="font-mono text-[11px] text-ink-faint">{{ social.handle }}</span>
          </a>
        </div>
      </div>
    </div>

    <form
      novalidate
      class="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
      @submit.prevent="submitContact"
    >
      <div class="space-y-5">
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
              class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
            >
              Nama Lengkap
            </label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              placeholder="Nama Anda"
              :aria-invalid="Boolean(fieldErrors.name)"
              :aria-describedby="fieldErrors.name ? 'err-contact-name' : undefined"
              class="mt-1.5 w-full rounded-xl border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              :class="fieldErrors.name ? 'border-accent' : 'border-line focus:border-ink'"
              @blur="handleBlur('name')"
              @input="handleFieldInput('name')"
            >
            <p
              v-if="fieldErrors.name"
              id="err-contact-name"
              class="mt-1 text-xs font-medium text-accent"
            >
              {{ fieldErrors.name }}
            </p>
          </div>

          <div>
            <label
              for="contact-email"
              class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
            >
              Email Balasan
            </label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="nama@perusahaan.com"
              :aria-invalid="Boolean(fieldErrors.email)"
              :aria-describedby="fieldErrors.email ? 'err-contact-email' : undefined"
              class="mt-1.5 w-full rounded-xl border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              :class="fieldErrors.email ? 'border-accent' : 'border-line focus:border-ink'"
              @blur="handleBlur('email')"
              @input="handleFieldInput('email')"
            >
            <p
              v-if="fieldErrors.email"
              id="err-contact-email"
              class="mt-1 text-xs font-medium text-accent"
            >
              {{ fieldErrors.email }}
            </p>
          </div>
        </div>

        <div>
          <label
            for="contact-subject"
            class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            Subjek / Ruang Lingkup
          </label>
          <input
            id="contact-subject"
            v-model="form.subject"
            type="text"
            placeholder="Misal: Pengembangan Platform SaaS B2B / Posisi Fullstack"
            :aria-invalid="Boolean(fieldErrors.subject)"
            :aria-describedby="fieldErrors.subject ? 'err-contact-subject' : undefined"
            class="mt-1.5 w-full rounded-xl border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            :class="fieldErrors.subject ? 'border-accent' : 'border-line focus:border-ink'"
            @blur="handleBlur('subject')"
            @input="handleFieldInput('subject')"
          >
          <p
            v-if="fieldErrors.subject"
            id="err-contact-subject"
            class="mt-1 text-xs font-medium text-accent"
          >
            {{ fieldErrors.subject }}
          </p>
        </div>

        <div>
          <label
            for="contact-message"
            class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            Konteks Kebutuhan
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            rows="4"
            placeholder="Ceritakan gambaran masalah, jadwal target, atau arsitektur yang ingin dibangun..."
            :aria-invalid="Boolean(fieldErrors.message)"
            :aria-describedby="fieldErrors.message ? 'err-contact-message' : undefined"
            class="mt-1.5 w-full resize-y rounded-xl border bg-paper px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-faint focus:outline-none"
            :class="fieldErrors.message ? 'border-accent' : 'border-line focus:border-ink'"
            @blur="handleBlur('message')"
            @input="handleFieldInput('message')"
          />
          <p
            v-if="fieldErrors.message"
            id="err-contact-message"
            class="mt-1 text-xs font-medium text-accent"
          >
            {{ fieldErrors.message }}
          </p>
        </div>

        <div
          v-if="serverMessage"
          role="status"
          aria-live="polite"
          class="flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-sm"
          :class="
            status === 'success'
              ? 'border-status/40 bg-status-soft text-status'
              : 'border-accent/40 bg-accent-soft text-accent-ink'
          "
        >
          <AppIcon
            :name="status === 'success' ? 'check-circle' : 'warning-circle'"
            :active="true"
            :size="18"
            class="mt-0.5 shrink-0"
          />
          <div>
            <p class="font-medium">
              {{ serverMessage }}
            </p>
            <p
              v-if="referenceId && status === 'success'"
              class="mt-0.5 font-mono text-xs opacity-85"
            >
              Ref ID: {{ referenceId }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span class="font-mono text-[11px] text-ink-muted">
            Tervalidasi & disanitasi oleh Nuxt Nitro API
          </span>

          <button
            type="submit"
            :disabled="status === 'submitting'"
            class="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            <AppIcon
              name="paper-plane"
              :active="status === 'submitting' || status === 'success'"
              :size="16"
            />
            <span>{{ status === 'submitting' ? 'Mengirim Pesan...' : 'Kirim Pesan' }}</span>
          </button>
        </div>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  password: string
  submitting: boolean
  errorMessage: string
  isDevFallback: boolean
}>()

const emit = defineEmits<{
  'update:password': [value: string]
  'submit': []
}>()

const showPassword = ref(false)
</script>

<template>
  <div class="w-full max-w-sm space-y-5">
    <div class="text-center">
      <div class="font-display text-2xl font-extrabold tracking-tight text-ink">
        geroo<span class="text-accent">.</span>
      </div>
      <p class="mt-1 text-xs text-ink-muted">
        Masuk untuk mengelola konten portfolio
      </p>
    </div>

    <BaseCard padding="lg">
      <div
        v-if="props.isDevFallback"
        class="mb-4 rounded-xl border border-line bg-surface-sunken px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary"
      >
        Password dev lokal:
        <code class="rounded bg-surface px-1 py-0.5 font-semibold text-ink">geroo-dev-admin</code>
      </div>

      <form
        class="space-y-4"
        @submit.prevent="emit('submit')"
      >
        <div>
          <label
            for="admin-password-input"
            class="block text-xs font-medium text-ink-secondary"
          >
            Password Admin
          </label>
          <div class="relative mt-1.5">
            <input
              id="admin-password-input"
              :value="props.password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="Masukkan password admin"
              class="h-10 w-full rounded-xl border border-line bg-surface pr-16 pl-3.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              @input="emit('update:password', ($event.target as HTMLInputElement).value)"
            >
            <button
              type="button"
              class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded px-1.5 py-0.5 text-[11px] font-medium text-ink-muted hover:text-ink"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'Tutup' : 'Lihat' }}
            </button>
          </div>
        </div>

        <p
          v-if="props.errorMessage"
          role="alert"
          class="flex items-center gap-2 rounded-xl border border-danger/35 bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger"
        >
          <AppIcon
            name="warning-circle"
            :active="true"
            :size="15"
          />
          <span>{{ props.errorMessage }}</span>
        </p>

        <BaseButton
          type="submit"
          variant="primary"
          block
          :disabled="props.submitting"
        >
          {{ props.submitting ? 'Memverifikasi...' : 'Masuk' }}
        </BaseButton>
      </form>
    </BaseCard>

    <div class="text-center">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
      >
        <AppIcon
          name="arrow-left"
          :size="13"
        />
        <span>Kembali ke Portfolio</span>
      </NuxtLink>
    </div>
  </div>
</template>

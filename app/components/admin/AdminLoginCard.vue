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
</script>

<template>
  <div class="mx-auto max-w-md rounded-2xl border border-line bg-surface p-7 sm:p-9">
    <div class="space-y-2">
      <div class="inline-flex items-center gap-2 rounded-full border border-line bg-surface-sunken px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
        <AppIcon
          name="lock"
          :active="props.password.length > 0"
          :size="14"
          class="text-accent"
        />
        <span>CMS Admin Gate</span>
      </div>
      <h1 class="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
        Masuk ke Admin Workbench
      </h1>
      <p class="text-sm leading-relaxed text-ink-secondary">
        Kelola profil, studi kasus, tech stack, dan pengalaman langsung dari browser tanpa mengedit kode.
      </p>
    </div>

    <div
      v-if="props.isDevFallback"
      class="mt-4 rounded-xl border border-line bg-surface-sunken px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary"
    >
      <strong class="font-semibold text-ink">Mode Dev Lokal:</strong>
      <code class="ml-1 rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] text-accent">NUXT_ADMIN_SECRET</code>
      belum diset, gunakan password sementara
      <code class="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">geroo-dev-admin</code>.
    </div>

    <form
      class="mt-6 space-y-4"
      @submit.prevent="emit('submit')"
    >
      <div>
        <label
          for="admin-password-input"
          class="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
        >
          Password Admin
        </label>
        <input
          id="admin-password-input"
          :value="props.password"
          type="password"
          autocomplete="current-password"
          placeholder="Masukkan NUXT_ADMIN_SECRET"
          class="mt-1.5 w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none"
          @input="emit('update:password', ($event.target as HTMLInputElement).value)"
        >
      </div>

      <p
        v-if="props.errorMessage"
        role="alert"
        class="flex items-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-3.5 py-2.5 text-xs font-medium text-accent-ink"
      >
        <AppIcon
          name="warning-circle"
          :active="true"
          :size="16"
        />
        <span>{{ props.errorMessage }}</span>
      </p>

      <button
        type="submit"
        :disabled="props.submitting"
        class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-surface transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        <AppIcon
          name="lock"
          :active="props.submitting"
          :size="16"
        />
        <span>{{ props.submitting ? 'Memverifikasi...' : 'Masuk ke CMS' }}</span>
      </button>
    </form>
  </div>
</template>

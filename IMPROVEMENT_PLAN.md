# Improvement & Audit Execution Plan — Geroo Portfolio

> Dokumen pelacakan lintas sesi untuk mengeksekusi hasil `/audit` dan peningkatan fitur/engineering secara bertahap.
> Setiap fase wajib lolos gerbang verifikasi (`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`) sebelum lanjut ke fase berikutnya.

---

## Ringkasan Target

- **Target Audiens:** Rekruter lokal & global, engineering lead, serta klien freelance.
- **Arsitektur Tema:** Dual-mode (**Light Editorial Swiss Paper** + **Dark Editorial Drafting Slate**) dengan kontras WCAG AA (`>= 4.5:1`).
- **Penyederhanaan Flow:** Hapus `ProjectInspectorSheet` drawer; klik proyek & perintah langsung menuju halaman detail `/projects/[slug]`.
- **Ekspansi Produk:** Bilingual `ID / EN`, kelengkapan CMS (Education, Principles, CV/Resume PDF), SEO dinamis (`sitemap.xml`), dan keamanan/validasi solid.

---

## Phase 1 — Foundation, Sanitasi Bug, Cleanup, & Security/SEO Quick Wins

- [x] **Design Context & Tracking Docs:** Buat `.better-web-ui.md` dan `IMPROVEMENT_PLAN.md` lintas sesi.
- [x] **Fix Sanitasi `<` / `>` di CMS & Kontak:** Perbaiki `sanitizePlainText` (`server/utils/contactValidator.ts`) agar hanya menghapus HTML tag (`<\/?[a-zA-Z][^>]*>`) tanpa menghapus operator teknis seperti `< 24 jam kerja` atau `< 50ms`, lalu pulihkan `"Balasan rata-rata < 24 jam kerja"` di `server/data/portfolio.json`.
- [x] **Konsolidasi Dead Code `app/data/` & Dead State:** Pindahkan import `NAV_SECTIONS` di `app/composables/system/useActiveSection.ts` dan test ke `~~/shared/data/portfolio`, hapus folder duplikat `app/data/*`, serta hapus unused state `activePrincipleIndex` / `setActivePrinciple` dari `app/composables/portfolio/usePortfolioData.ts`.
- [x] **Rate Limiting Admin Login:** Terapkan sliding-window rate limiter pada `POST /api/admin/login` (`server/api/admin/login.post.ts` + generalisasi `server/utils/rateLimiter.ts`).
- [x] **SEO & Favicon Binary:**
  - Buat dynamic `server/routes/sitemap.xml.ts` dari `readPortfolioBundle()`.
  - Perbarui `public/robots.txt` (`Disallow: /admin`).
  - Generate `public/favicon.ico` binary asli (bukan salinan SVG 343B).
  - Verifikasi 4 gerbang (`lint`, `typecheck`, `test`, `build`).

---

## Phase 2 — Theming, WCAG AA Contrast, & Light/Dark Mode

- [x] **Perbaikan Kontras Token (`app/assets/css/main.css`):**
  - Naikkan kontras `--color-ink-faint` agar lolos WCAG AA (`>= 4.5:1` di atas `--color-surface` dan `--color-paper`).
  - Pastikan teks kecil/error menggunakan `--color-accent-ink` dan `--color-status-ink` (bukan warna aksen mid-lightness yang kontrasnya `< 4.5:1`).
- [x] **Dark Mode Token Palette + Anti-FOUC Init:**
  - Tambahkan varian `.dark` di `app/assets/css/main.css` (`--color-paper`, `--color-surface`, `--color-surface-sunken`, `--color-surface-hover`, `--color-ink*`, `--color-line*`, `--color-accent*`, `--color-status*`, serta penyesuaian `.paper-drafting-grid`).
  - Buat composable `useTheme()` (`app/composables/system/useTheme.ts`) yang sinkron dengan `localStorage`, `prefers-color-scheme`, dan meta `theme-color`.
  - Tambahkan inline `<script>` ringkas via `useHead` / `nuxt.config.ts` agar kelas `.dark` terpasang sebelum paint (zero FOUC).
- [x] **UI Theme Switcher & Command Palette:**
  - Tambahkan tombol toggle Light/Dark (ikon `sun` / `moon` di `iconRegistry.ts` & `shared/types/icons.ts`) pada `TopNavBar.vue` dan menu mobile.
  - Tambahkan perintah `Ganti Tema (Light / Dark)` di `useCommandRegistry.ts` + perintah `theme` di `useTerminalCommands.ts`.
  - Tambah unit test untuk `useTheme` / helper tema & verifikasi 4 gerbang.

---

## Phase 3 — Streamline Flow (Hapus Inspector Drawer) & Responsive Polish

- [x] **Hapus `ProjectInspectorSheet` & Langsung ke `/projects/[slug]`:**
  - Hapus `app/components/projects/ProjectInspectorSheet.vue` dan mounting-nya di `app/pages/index.vue`.
  - Refactor `useProjectInspector.ts` menjadi `useArchitectureDiagram.ts` (fokus state node aktif pada diagram arsitektur di `/projects/[slug]`).
  - Sederhanakan `ProjectCard.vue`: jadikan seluruh kartu / CTA utama mengarah langsung ke `/projects/[slug]` (1 primary action, tanpa dua tombol bersaing).
  - Perbarui `useCommandRegistry.ts` (1 entry per studi kasus menuju `/projects/[slug]`) dan `useTerminalCommands.ts` (`inspect <slug>` langsung navigasi ke `/projects/[slug]` atau alias `goto`).
- [x] **Fix Grid Proyek Saat Difilter (`ProjectBentoSection.vue` + `ProjectCard.vue`):**
  - Sesuaikan span kolom dinamis agar `1`, `2`, `3`, `4+` item di hasil filter tidak menyisakan kolom kosong di sisi kanan.
- [x] **Visibilitas Status `Available` & Touch Targets (`>= 44x44px`):**
  - Tampilkan indikator `Available` di `BentoHero.vue` agar terlihat di seluruh resolusi layar.
  - Pastikan semua kontrol mobile dan tombol ikon (`TopNavBar`, `ProjectMediaPreview`, `CommandPalette`, `admin.vue`) minimal `44x44px`.
- [x] **Reduced Motion & Video Playback Control:**
  - Hormati `prefers-reduced-motion` untuk `<video>` di `ProjectMediaPreview.vue` + `IntersectionObserver` auto-pause saat di luar viewport.
- [ ] **Media Asset Compression (Opsional / Butuh Tooling Gambar/Video):**
  - Kompres `public/og-image.png` (`~697 KB` -> `< 200 KB`) & generate poster image untuk `auto-layout-form-builder-demo-mxfrjr9a.webm` (ditunda karena Pillow/`ffmpeg` belum terpasang di environment).

---

## Phase 4 — Accessibility Hardening (`/harden`)

- [x] **Shared `useFocusTrap` Composable (`app/composables/ui/useFocusTrap.ts`):**
  - Tangkap `Tab` / `Shift+Tab`, fokus awal otomatis, `Escape` untuk tutup, dan kembalikan fokus ke elemen pemicu saat tutup.
  - Terapkan pada `CommandPalette.vue`, `TopNavBar.vue` (mobile drawer), `IconPickerModal.vue`, dan `ConfirmDialog.vue`.
- [x] **ARIA Combobox & Tablist Compliance:**
  - Lengkapi `CommandPalette.vue` dengan `role="combobox"`, `aria-controls`, `aria-activedescendant`, `id` pada opsi, dan `aria-live="polite"` pada counter hasil.
  - Ubah tombol filter di `ProjectBentoSection.vue` dan `StackMatrix.vue` dari `role="tablist"` menjadi tombol filter dengan `aria-pressed`.
  - Lengkapi `ExperienceTimeline.vue` dan `ArchitectureDiagram.vue` dengan navigasi keyboard panah (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`) serta `aria-controls` / `aria-labelledby`.

---

## Phase 5 — Full CMS Coverage, Bilingual (`ID / EN`), CV Download, & Docs

- [x] **Ekspansi CMS (`/admin` & `shared/types/portfolio.ts`):**
  - Pindahkan `EDUCATION_AND_LEADERSHIP` ke dalam `PortfolioContentBundle` (`education` array) agar bisa diedit dari `/admin`.
  - Tambahkan tab editor `Prinsip & Edukasi` di `app/pages/admin.vue`.
  - Tambahkan dukungan unggah & tautan **CV / Resume (PDF)** pada profil CMS (`cvUrl`), dengan tombol unduh di `BentoHero.vue` / `ContactSection.vue`.
- [x] **Bilingual Support (`ID / EN`):**
  - Buat composable `useLocale()` (`id` | `en`) dengan switcher di `TopNavBar.vue`, `CommandPalette`, dan `usePortfolioSeo` (`htmlAttrs.lang`).
  - Terjemahkan seluruh label UI shell, terminal, dan validasi form; sediakan fallback/field opsional terjemahan konten portofolio.
- [x] **Sinkronisasi Dokumentasi & Test:**
  - Perbarui `README.md` (hapus sisa template Nuxt Minimal Starter, dokumentasikan env vars, CMS `/admin`, dan arsitektur).
  - Sinkronkan `TODO.md` dan `IMPROVEMENT_PLAN.md` agar sesuai stack aktual (Nuxt 4 + Tailwind v4 + Nitro).
  - Tambah unit test untuk setiap modul baru & verifikasi penuh.

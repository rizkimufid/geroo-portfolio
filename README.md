# Geroo Portfolio — Rizki Mufid

Portfolio editorial interaktif berbasis **Nuxt 4**, **Vue 3**, **TypeScript strict**, **Tailwind CSS v4**, dan **Nitro CMS** dengan tema ganda (*Light Editorial Swiss Paper* & *Dark Drafting Slate*) serta antarmuka dwibahasa (**ID / EN**).

---

## Arsitektur & Fitur Utama

- **Light & Dark Editorial Theme:** Token warna OKLCH (`app/assets/css/main.css`), inisialisasi anti-FOUC sebelum paint, dan toggle sinkron via Header, Command Palette (`Ctrl/Cmd + K`), atau Terminal (`theme light|dark|system`).
- **Bilingual UI Shell (`ID / EN`):** Pengalih bahasa langsung di Header, Command Palette, dan Terminal (`lang id|en`).
- **Interactive Workbench:** Terminal interaktif (`workbench.cli`) dengan tab-autocomplete & histori perintah, serta Command Palette dengan ARIA combobox & keyboard navigation penuh.
- **Built-in Admin CMS (`/admin`):** Aktif saat `npm run dev` (diblokir `404` otomatis di produksi oleh `server/middleware/admin-dev-only.ts`) untuk mengelola Profil & CV PDF, Studi Kasus + Media Preview, Tech Stack + Icon Picker, Pengalaman, serta Prinsip & Edukasi.
- **Nitro API & Keamanan:** Cookie `HttpOnly` bertanda tangan HMAC Web Crypto (`NUXT_ADMIN_SECRET`), rate limiter sliding-window pada `/api/contact` dan `/api/admin/login`, honeypot anti-bot, sanitasi input, serta `sitemap.xml` dinamis.

---

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env
npm run dev
```

Aplikasi berjalan di `http://localhost:3000`. Halaman CMS lokal tersedia di `http://localhost:3000/admin` (password default mode dev: `geroo-dev-admin` jika `NUXT_ADMIN_SECRET` belum disetel).

---

## Environment Variables

| Variable | Wajib di Produksi | Fungsi |
| :--- | :--- | :--- |
| `NUXT_RESEND_API_KEY` | Ya (untuk form kontak) | API key Resend di `POST /api/contact` |
| `NUXT_CONTACT_TO_EMAIL` | Opsional | Alamat email penerima pesan formulir kontak |
| `NUXT_ADMIN_SECRET` | Lokal / Admin CMS | Secret untuk tanda tangan HMAC sesi `/admin` |

---

## Gerbang Verifikasi (Verification Gates)

```bash
npm run lint       # ESLint (@nuxt/eslint)
npm run typecheck  # TypeScript check (nuxt typecheck)
npm test           # Vitest unit test suite
npm run build      # Production SSR/Nitro build
```

---

## Struktur Direktori Inti

- `app/pages/` — Halaman utama (`index.vue`), studi kasus (`/projects/[slug]`), dan CMS lokal (`admin.vue`).
- `app/components/` — Komponen UI terorganisasi per domain (`bento/`, `projects/`, `workbench/`, `contact/`, `admin/`, `layout/`, `ui/`).
- `app/composables/` — Seluruh state dan logika domain terpisah dari template (`portfolio/`, `command-palette/`, `terminal/`, `admin/`, `contact/`, `seo/`, `system/`, `ui/`).
- `shared/` — Kontrak tipe TypeScript (`shared/types/`) dan sumber data default tunggal (`shared/data/portfolio.ts`).
- `server/` — Endpoint Nitro API, validator, rate limiter, middleware dev-only, `sitemap.xml.ts`, dan penyimpanan JSON CMS (`server/data/portfolio.json`).
- `tests/` — Suite unit test Vitest untuk server validator, rate limiter, dan logika composable.

# TODO — Geroo Portfolio

> **File ini selalu diupdate** tiap selesai pengerjaan.
> Rencana lintas sesi detail tercatat di `IMPROVEMENT_PLAN.md` dan konteks desain di `.better-web-ui.md`.

---

## ✅ Selesai
- Fondasi Nuxt 4 + Tailwind CSS v4 (OKLCH Light Editorial / Swiss Paper & Dark Drafting Slate tanpa `tailwind.config.js`).
- Konteks desain kanonis (`.better-web-ui.md`) & roadmap eksekusi lintas sesi (`IMPROVEMENT_PLAN.md`).
- Sistem ikon dual-state (`@phosphor-icons/vue` + `<AppIcon>`) dengan transisi `regular` (line) ke `fill` (filled) saat *active*.
- Pemisahan UI & logika ketat ke dalam composable per folder domain (`portfolio/`, `command-palette/`, `terminal/`, `system/`, `contact/`, `seo/`, `admin/`, `ui/`).
- **Built-in Admin Workbench CMS (`/admin`)** berbasis Nitro `useStorage('cms')` (`server/data/portfolio.json`), autentikasi cookie `HttpOnly` bertanda tangan HMAC Web Crypto (`NUXT_ADMIN_SECRET`), upload media preview (MP4/WebM/GIF/PNG/JPG), upload CV PDF, serta editor Prinsip & Edukasi.
- Keamanan & SEO: rate limiter pada `/api/contact` dan `/api/admin/login`, fix bug sanitasi `<` / `>`, `sitemap.xml` dinamis, `robots.txt`, serta `favicon.ico` binary multi-size.
- Penyederhanaan flow studi kasus (hapus `ProjectInspectorSheet` -> langsung ke `/projects/[slug]`), grid proyek seimbang saat difilter, badge `Available` di `BentoHero`, touch targets `>= 44x44px`, dan `prefers-reduced-motion` pada video.
- Aksesibilitas (`/harden`): shared `useFocusTrap` di seluruh modal/drawer, ARIA `combobox` pada `CommandPalette`, `aria-pressed` untuk filter, dan `useTablistNavigation` dengan navigasi panah penuh.
- Dwibahasa UI (`ID / EN`) di Header, Command Palette, dan Terminal (`lang id|en`).

---

## 🔜 Selanjutnya
- Set environment variable `NUXT_RESEND_API_KEY` dan `NUXT_ADMIN_SECRET` sebelum deploy produksi.
- Unggah CV PDF final dan perbarui konten proyek/studi kasus lewat `/admin`.
- *(Opsional)* Kompres `public/og-image.png` (`~697 KB` -> `< 200 KB`) & generate poster image video demo saat tooling gambar/video (`Pillow`/`ffmpeg`) tersedia.

# TODO — Geroo Portfolio

> **File ini selalu diupdate** tiap selesai pengerjaan.
> Lihat `WORKFLOW.md` untuk alur eksekusi.

---

## ✅ Selesai
- Fondasi Nuxt 4 + Tailwind CSS v4 (OKLCH Light Editorial / Swiss Paper tokens tanpa `tailwind.config.js`).
- Repositioning konten, stack, & 4 studi kasus ke **Frontend & Product Engineer** (UI Architecture, Design Systems, SSR/Performance, & BFF/API praktis).
- Sistem ikon dual-state (`@phosphor-icons/vue` + `<AppIcon>`) dengan transisi `regular` (line) ke `fill` (filled) saat *active*.
- Pemisahan UI & logika ketat ke dalam composable per folder domain (`portfolio/`, `command-palette/`, `terminal/`, `system/`, `contact/`, `seo/`, `admin/`).
- **Built-in Admin Workbench CMS (`/admin`)** berbasis Nitro `useStorage('cms')` (`server/data/portfolio.json`), autentikasi cookie `HttpOnly` bertanda tangan HMAC Web Crypto (`NUXT_ADMIN_SECRET`), serta SSR hydration sinkron.
- Endpoint Nitro `POST /api/contact`, `GET /api/health`, `/api/admin/*`, dan `/api/cms/*`.
- Suite unit test Vitest (`17/17` hijau) & lulus seluruh gerbang verifikasi (`lint`, `typecheck`, `build`, `test`) + QA browser langsung.

---

## 🔜 Selanjutnya
- Set environment variable `NUXT_ADMIN_SECRET` pada `.env` lokal maupun server produksi sebelum deploy.
- Login ke `/admin` untuk mengisi studi kasus, tautan live/repo, dan biodata pribadi Anda secara langsung dari browser.
- Menghubungkan `server/api/contact.post.ts` ke penyedia pengiriman email produksi (misal Resend / SMTP).

---

## 💡 Backlog (belum prioritas)
- Menambahkan dukungan upload gambar pratinjau proyek di `/admin`.
- Menambahkan bagian tulisan teknis / *engineering notes*.

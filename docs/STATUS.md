# STATUS

Catatan progres project portfolio.

## Ringkasan

- Fase saat ini: **Fase 3 selesai — konten terpasang, menunggu aset foto**
- Terakhir diperbarui: 2026-12-14

## Sudah selesai

- [x] Repo dikosongkan dari project TaskFlow
- [x] Scaffold Next.js 16, TypeScript, Tailwind dipertahankan
- [x] README, AGENTS.md, dan docs ditulis ulang untuk portfolio
- [x] Riwayat Git direset menjadi satu commit awal
- [x] Repo GitHub diganti nama menjadi `portfolio`
- [x] **Fase 1** — template dipilih: Magic UI Portfolio (MIT)
- [x] **Fase 2** — integrasi template: komponen, Tailwind v4, shadcn/ui
- [x] **Fase 3** — seluruh konten personal branding disusun dari dokumen Drive
- [x] Font di-host sendiri (`geist`) agar build tidak bergantung Google Fonts
- [x] `npm run build` lolos · `npm run lint` 0 masalah
- [x] Verifikasi 7 ketentuan tugas: seluruhnya muncul di HTML hasil render

## Sedang dikerjakan

- Menunggu aset foto dari pengguna (lihat `docs/PANDUAN-ASET.md`)

## Berikutnya

- Ganti 22 placeholder gambar dengan foto asli
- Isi URL LinkedIn dan Instagram yang sebenarnya
- Verifikasi tampilan desktop & ponsel oleh pengguna
- Deploy otomatis ke Vercel via push ke `main`

## Blocker

- Tidak ada blocker teknis. Menunggu aset gambar.

## Keputusan penting

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-12-14 | Reset total repo dan riwayat Git | Memulai website portfolio dari nol |
| 2026-12-14 | Stack tetap Next.js 16 + TypeScript + Tailwind | Scaffold sudah terpasang dan cocok untuk Vercel |
| 2026-12-14 | Template: Magic UI Portfolio | Stack identik, tanpa backend, build terbukti lolos |
| 2026-12-14 | Struktur data terpusat di `src/data/resume.tsx` | Satu sumber kebenaran, mudah diperbarui |
| 2026-12-14 | Font self-host (`geist`), bukan Google Fonts | Build tidak bergantung jaringan luar |
| 2026-12-14 | Animasi tidak menyembunyikan konten | Aksesibilitas + SEO + tahan JS gagal |
| 2026-12-14 | Config Tailwind memakai `postcss`, bukan loader turbopack | Konfigurasi ini yang terbukti lolos build |

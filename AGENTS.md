# AGENTS.md - Portfolio

Aturan kerja untuk AI coding agent di project ini.

## Baca dulu

1. `README.md` - cara menjalankan project
2. `docs/ROADMAP.md` - tahapan pekerjaan
3. `docs/STATUS.md` - progres terakhir dan keputusan

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Folder aplikasi: `src/`
- Import alias: `@/*`
- Package manager: npm
- Hosting: Vercel (gratis)

## Dokumentasi Next.js

Project ini memakai Next.js 16. Sebelum memakai API atau konfigurasi Next.js, baca dokumentasi yang sesuai di `node_modules/next/dist/docs/` setelah `npm install`. Jangan mengandalkan pola dari Next.js versi lama.

## Alur kerja

1. Baca dokumen di atas dan periksa struktur project.
2. Tulis rencana singkat dan daftar file yang akan diubah.
3. Tunggu persetujuan pengguna sebelum perubahan besar.
4. Kerjakan per langkah kecil, bukan seluruh scope sekaligus.
5. Perbarui `docs/STATUS.md` setelah langkah selesai.

## Perintah

```bash
npm install
npm run dev
npm run build
npm run lint
```

Selalu jalankan `npm run build` sebelum menyatakan pekerjaan selesai.

## Konvensi

- Gunakan TypeScript, bukan JavaScript.
- Gunakan Server Component secara default; tambahkan `"use client"` hanya bila perlu.
- Ikuti Tailwind untuk styling; hindari CSS inline yang panjang.
- Komponen kecil, jelas, dan diberi nama sesuai fungsinya.
- Komentar kode dalam Bahasa Indonesia.
- Jangan menambah dependency tanpa menjelaskan alasannya dan mendapat izin.

## Larangan

- Jangan commit API key, token, atau isi `.env.local`.
- Jangan memakai layanan berbayar untuk project ini.
- Jangan mengubah konfigurasi deploy tanpa konfirmasi.
- Jangan menghapus file pengguna tanpa konfirmasi.
- Jangan melakukan `git push` atau deploy tanpa izin.
- Jangan mengklaim selesai tanpa menjalankan build.

## Definition of Done

- semua acceptance criteria langkah terpenuhi,
- `npm run build` berhasil,
- tampilan desktop dan mobile diperiksa,
- tidak ada error di console browser,
- `docs/STATUS.md` diperbarui,
- perubahan dijelaskan kepada pengguna.

## Deploy

- Repo GitHub terhubung ke Vercel.
- Push ke branch utama memicu deploy otomatis.
- Environment variable diatur di dashboard Vercel, bukan di repo.

## Konteks project

- Nama: Portfolio
- Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

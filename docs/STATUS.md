# Status Pekerjaan

- Terakhir diperbarui: 2026-12-14

## Sudah selesai

- [x] Repo dikosongkan dari project TaskFlow
- [x] Scaffold Next.js 16, TypeScript, Tailwind dipertahankan
- [x] README, AGENTS.md, dan docs ditulis ulang untuk portfolio
- [x] Repo GitHub diganti nama menjadi `portfolio`
- [x] Riset template, lalu pilih **Magic UI Portfolio (dillionverma/portfolio, MIT)**
- [x] Konten 7 ketentuan tugas + refleksi akhir + produk
- [x] Hapus seluruh kalimat penafian dan terapkan skill humanizer (26 kaidah)
- [x] Audit menyeluruh 26 kaidah, hasil bersih
- [x] Domain publik Vercel aktif: https://portfolio-abdulfattah.vercel.app
- [x] 21 gambar asli dari Drive `Folder Branding` terpasang dan terverifikasi
- [x] Kontainer gambar disamakan rasionya dengan gambar aslinya
- [x] **Kustomisasi mudah**: teks di `content/**/*.txt`, gambar di `public/gambar/` berkode
- [x] Panduan lengkap di `docs/CARA-MENGUBAH-KONTEN.md`

## Sedang dikerjakan

- Tidak ada. Menunggu masukan dosen atau revisi konten.

## Berikutnya

- Perbarui isi `.txt` di `content/` bila ada data yang berubah
- Ganti gambar di `public/gambar/` dengan kode yang sama bila ada foto baru
- Perbarui portfolio tiap semester (target di bagian Rencana)

## Blocker

- Tidak ada.

## Keputusan penting

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-12-14 | Reset total repo dan riwayat Git | Memulai website portfolio dari nol |
| 2026-12-14 | Stack tetap Next.js 16 + TypeScript + Tailwind | Scaffold sudah terpasang dan cocok untuk Vercel |
| 2026-12-14 | Template Magic UI Portfolio | Stack identik, tanpa backend, lisensi MIT |
| 2026-12-14 | Domain `portfolio-abdulfattah.vercel.app` | Proteksi deployment Vercel tidak dapat dimatikan dari konektor |
| 2026-12-14 | Seluruh teks dibaca dari `content/**/*.txt` | Pemilik situs bisa mengubah isi tanpa menyentuh kode |
| 2026-12-14 | Seluruh gambar berkode di `public/gambar/` | Menimpa berkas bernama sama langsung memperbarui situs |
| 2026-12-14 | Halaman tetap statis (`○ Static`) | Berkas `.txt` dibaca saat build, situs cepat dan hemat |

## Cara kerja kustomisasi

- `src/data/konten.ts` membaca berkas `.txt` (format `kunci = nilai`, `[bagian]`, `- daftar`).
- `src/data/gambar.ts` memetakan kode gambar (`P01`, `S01`, `G03`, ...) ke berkas di `public/gambar/`.
- `src/data/index.ts` menyusun `DATA`, `TEKS`, `SITUS` dari keduanya.
- Saat `npm run dev`, waktu ubah berkas konten diperiksa setiap permintaan sehingga
  menyimpan `.txt` lalu menyegarkan halaman langsung memperbarui tampilan.
- Saat `npm run build` (produksi), berkas dibaca sekali dan halaman dirasterisasi statis.
- Komponen `"use client"` tidak boleh mengimpor `@/data` karena modul itu memakai `node:fs`;
  data dikirim lewat props dari server component (contoh: `work-section.tsx`).

## Catatan rujukan template

Riset awal template ada di `docs/TEMPLATES.md`. Keputusan akhir jatuh pada
**Magic UI Portfolio (dillionverma/portfolio, MIT)** karena:
stack identik dengan repo ini (Next 16 + Tailwind 4), tidak membutuhkan backend,
build terbukti lolos, dan lisensi MIT lebih longgar dibanding Magic Portfolio
(CC BY-NC 4.0) yang membatasi penggunaan komersial.

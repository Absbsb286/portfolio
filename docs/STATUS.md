# STATUS

Catatan progres project portfolio.

## Ringkasan

- Fase saat ini: **reset repo selesai, menunggu pemilihan template**
- Terakhir diperbarui: 2026-12-14

## Sudah selesai

- [x] Repo dikosongkan dari project TaskFlow
- [x] Scaffold Next.js 16, TypeScript, Tailwind dipertahankan
- [x] README, AGENTS.md, dan docs ditulis ulang untuk portfolio
- [x] Riwayat Git direset menjadi satu commit awal
- [x] Repo GitHub diganti nama menjadi `portfolio`
- [x] **Riset template** — shortlist dan alasan pemilihan dicatat di `docs/TEMPLATES.md`

## Sedang dikerjakan

- Memilih template portfolio dari GitHub (shortlist di `docs/TEMPLATES.md`)

## Berikutnya

- Sesuaikan template dengan identitas dan isi portfolio
- Isi konten: profil, karya, kontak
- Verifikasi build, tampilan desktop/mobile, dan aksesibilitas
- Deploy

## Blocker

- Belum ada.

## Keputusan penting

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-12-14 | Reset total repo dan riwayat Git | Memulai website portfolio dari nol |
| 2026-12-14 | Stack tetap Next.js 16 + TypeScript + Tailwind | Scaffold sudah terpasang dan cocok untuk Vercel |

## Catatan rujukan template

Riset awal template ada di `docs/TEMPLATES.md`. Keputusan akhir jatuh pada
**Magic UI Portfolio (dillionverma/portfolio, MIT)** karena:
stack identik dengan repo ini (Next 16 + Tailwind 4), tidak membutuhkan backend,
build terbukti lolos, dan lisensi MIT lebih longgar dibanding Magic Portfolio
(CC BY-NC 4.0) yang membatasi penggunaan komersial.

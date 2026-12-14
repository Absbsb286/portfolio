# Portfolio

Website portfolio pribadi.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Vercel (hosting)

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Mengambil dan mengedit di VS Code (komputer sendiri)

Sekali saja, siapkan: **Git** (https://git-scm.com/downloads), **Node.js 20 atau lebih baru** (https://nodejs.org), dan **VS Code** (https://code.visualstudio.com).

```bash
# 1. Unduh salinan repo dari GitHub (folder "portfolio" akan terbentuk)
git clone https://github.com/Absbsb286/portfolio.git

# 2. Masuk ke foldernya dan buka di VS Code
cd portfolio
code .

# 3. Pasang dependensi (sekali saja setelah clone)
npm install

# 4. Jalankan website di komputer sendiri
npm run dev
```

Buka `http://localhost:3000` di browser. Biarkan terminal itu berjalan.

Sekarang buka folder `content/` di panel kiri VS Code, ubah berkas `.txt`, lalu
simpan (`Ctrl + S`). Segarkan browser, perubahan langsung terlihat.

Kirim perubahan ke GitHub supaya situs Vercel ikut berubah:

```bash
git add -A
git commit -m "perbarui konten"
git push
```

Vercel membangun ulang otomatis setelah `git push` ke `main` (sekitar 1 menit).

Bila repo juga pernah diubah dari tempat lain, ambil dulu perubahan terbaru
sebelum mengedit:

```bash
git pull
```

Folder `node_modules/` dan `.next/` tidak ikut terkirim ke GitHub karena sudah
tercantum di `.gitignore`.

## Mengubah isi website

- **Teks** ada di folder `content/` (berkas `.txt`, satu per bagian/kartu).
- **Gambar** ada di folder `public/gambar/` (berkas berkode: `P01.jpg`, `S01.jpg`, ...).

Ubah `.txt` atau timpa gambar berkode yang sama, lalu simpan. Saat `npm run dev`
berjalan, perubahan langsung terlihat cukup dengan menyegarkan halaman.
Panduan lengkap: `docs/CARA-MENGUBAH-KONTEN.md`.

## Perintah

```bash
npm run dev      # development
npm run build    # verifikasi production build
npm run lint     # lint
```

## Struktur

```text
content/          # SELURUH teks website (.txt per bagian/kartu)
public/gambar/    # gambar berkode (P01, L01-L03, K01-K04, S01-S05, G01-G08)
src/
  app/            # route, layout, page
  components/     # komponen UI
  data/           # pembaca berkas content/ dan public/gambar/
docs/
  CARA-MENGUBAH-KONTEN.md  # panduan ubah teks dan gambar
  ROADMAP.md               # tahapan pekerjaan
  STATUS.md                # progres terakhir
```

## Dokumen

- `docs/CARA-MENGUBAH-KONTEN.md` - cara mengubah teks dan gambar
- `docs/ROADMAP.md` - tahapan pekerjaan
- `docs/STATUS.md` - progres dan keputusan
- `AGENTS.md` - aturan untuk AI coding agent

# Panduan Aset Gambar

Semua gambar disimpan di **satu folder**: `public/gambar/`.
Setiap berkas memakai **kode pendek** (P01, K01, S01, G01, ...).

**Cara mengganti:** timpa berkas dengan kode yang sama, lalu simpan.
Nama folder dan nama berkas tidak perlu diubah, tidak ada kode yang perlu disunting.
Cara memakai nama panjang (mis. `kekuatan-1.jpg`) bisa dilihat di `scripts/pasang-gambar.py`.

Daftar kode lengkap dan cara mengubah teks ada di `docs/CARA-MENGUBAH-KONTEN.md`.

## 1. Foto profil

| File | Ukuran | Rasio | Keterangan |
|---|---|---|---|
| `public/gambar/P01.jpg` | min. 400 × 400 px | 1 : 1 (persegi) | Wajah terlihat jelas, latar polos/terang, bukan selfie grup |

Tips: potong persegi di tengah wajah, kompres hingga < 200 KB.

## 2. Logo instansi

| File | Ukuran | Keterangan |
|---|---|---|
| `public/gambar/L01.png` | 200 × 200 px | Logo Universitas Sebelas Maret, latar transparan |
| `public/gambar/L02.png` | 200 × 200 px | Logo SMA Unggulan RUSHD Sragen |
| `public/gambar/L03.png` | 200 × 200 px | Logo Hibah Pembelajaran Berdampak / Jarpak |

Semua logo akan ditampilkan dalam lingkaran, jadi **gunakan gambar persegi dengan latar transparan**.

## 3. Kartu karya (section "Produk yang Saya Bangun")

| File | Ukuran | Rasio | Isi yang diharapkan |
|---|---|---|---|
| `public/gambar/K01.jpg` | 1200 × 750 px | 16 : 10 | Tangkapan layar dashboard Smart Room (grafik suhu/kelembapan/kebisingan) |
| `public/gambar/K02.jpg` | 1200 × 750 px | 16 : 10 | Sampul modul "From Sensors to Web Apps" |
| `public/gambar/K03.jpg` | 1200 × 750 px | 16 : 10 | Sampul modul Mikrokontroler–Sensor–IoT |
| `public/gambar/K04.jpg` | 1200 × 750 px | 16 : 10 | Halaman sampul / cuplikan laporan analisis media pembelajaran |

Tips: gunakan `Win + Shift + S` (Windows) atau `Cmd + Shift + 4` (macOS) untuk tangkapan layar. Simpan sebagai JPG kualitas 80.

## 4. Foto bukti tiap kekuatan (section "Kekuatan Utama")

| File | Ukuran | Rasio | Isi yang diharapkan |
|---|---|---|---|
| `public/gambar/S01.jpg` | 900 × 600 px | 3 : 2 | Foto/tangkapan layar proyek Smart Room (bukti *Technology System Builder*) |
| `public/gambar/S02.jpg` | 900 × 600 px | 3 : 2 | Halaman modul ML atau foto saat menyusun modul (*Instructional Designer*) |
| `public/gambar/S03.jpg` | 900 × 600 px | 3 : 2 | Foto bersama tim / rapat koordinasi (*Project Leader*) |
| `public/gambar/S04.jpg` | 900 × 600 px | 3 : 2 | Tangkapan alur wizard 4 langkah (*Complexity Simplifier*) |
| `public/gambar/S05.jpg` | 900 × 600 px | 3 : 2 | Tangkapan tabel hasil pengujian (*Evidence-driven*) |

## 5. Foto dokumentasi 8 kegiatan

| File | Kegiatan | Isi yang diharapkan |
|---|---|---|
| `public/gambar/G01.jpg` | Penyusunan Modul Mikrokontroler–Sensor–IoT | Foto sesi penyusunan / sampul modul |
| `public/gambar/G02.jpg` | Pembinaan Rutin Integrasi Mikrokontroler–Sensor–IoT | Foto siswa merangkai sensor |
| `public/gambar/G03.jpg` | Penyusunan Situs Web Smart Room | Tangkapan layar atau foto saat mengembangkan situs |
| `public/gambar/G04.jpg` | Pembinaan Rutin Penulisan Ilmiah | Foto sesi pembinaan menulis |
| `public/gambar/G05.jpg` | Pelatihan Proyek Berbasis IoT | Foto siswa dengan proyek IoT |
| `public/gambar/G06.jpg` | Penyusunan Machine Learning | Foto sesi pengolahan data / layar Google Colab |
| `public/gambar/G07.jpg` | Penyusunan Modul Machine Learning | Foto penyusunan modul |
| `public/gambar/G08.jpg` | Sosialisasi Hasil Machine Learning | Foto forum sosialisasi |

Semua foto kegiatan ditampilkan dengan **potongan lanskap 16 : 10**, minimal 800 × 500 px.

## 6. Ringkasan ukuran

| Jenis | Lebar ideal | Batas ukuran file |
|---|---|---|
| Foto profil | 400 px (persegi) | < 200 KB |
| Logo | 200 px (persegi) | < 50 KB |
| Kartu karya | 1200 px | < 300 KB |
| Foto kekuatan/kegiatan | 900–1200 px | < 250 KB |

---

## Cara mengecek hasilnya

```bash
npm run build   # pastikan masih lolos
npm run dev     # lihat di http://localhost:3000
```

Jika sebuah gambar belum ada, halaman tetap tampil (area gambar berwarna abu-abu),
jadi kamu bisa mengganti bertahap tanpa membuat website rusak.

## 9. Sumber gambar yang tersedia di Drive

Folder Drive `1vyGsl5IEQ8RtazX7W-VI0L0WTPzCBAyi` berisi **PDF dan satu subfolder Diagram**.
Tidak ada berkas foto (JPG/PNG) langsung di dalamnya, tetapi isi PDF bisa dijadikan sumber gambar.

| Berkas di Drive | Dipakai untuk gambar |
|---|---|
| `Laporan Dashboard.pdf` | `karya/smart-room.jpg`, `kekuatan/kekuatan-1.jpg` |
| `Modul-Machine-Learning-SMA.pdf` | `karya/modul-ml.jpg`, `kekuatan/kekuatan-2.jpg`, `kegiatan/kegiatan-7.jpg` |
| `Rancangan Modul IoT.pdf` | `karya/modul-iot.jpg`, `kekuatan/kekuatan-4.jpg`, `kegiatan/kegiatan-1.jpg` |
| `LAPORAN AKHIR Dinamika Media Pembelajaran.pdf` | `karya/analisis-media.jpg` |
| `Laporan Kemajuan.pdf` | `kekuatan/kekuatan-3.jpg`, `kekuatan/kekuatan-5.jpg`, `kegiatan/kegiatan-2..6.jpg` |
| `Diagram/` | alur wizard dan diagram sistem |
| `PROPOSAL MBKM TIM FATTAH.pdf` | cadangan untuk foto kegiatan |
| `Tugas Personal Branding.pdf` | acuan ketentuan tugas, bukan sumber gambar |

Yang **tidak bisa** diambil dari PDF mana pun:

- `profil.jpg` (foto wajah) — wajib foto asli
- `logo/uns.png`, `logo/rushd.png`, `logo/jarpak.png` — ambil dari situs resmi masing-masing lembaga
- `kegiatan/kegiatan-8.jpg` (foto forum sosialisasi) — butuh dokumentasi asli

Cara mengambil gambar dari PDF saat berkasnya sudah tersedia:

```bash
pip install --break-system-packages pymupdf pillow
python3 - <<'PY'
import pymupdf
doc = pymupdf.open("Laporan Dashboard.pdf")
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=150)
    pix.save(f"dashboard-hal{i+1}.png")
PY
```

## 10. Alat bantu: pasang gambar otomatis

Setelah gambar terkumpul, tidak perlu memotong manual satu per satu.

```bash
# 1. Taruh semua gambar hasil ke folder ini (nama bebas, yang penting sama dengan nama tujuan)
mkdir -p public/_sumber

# 2. Jalankan
pip install --break-system-packages pillow   # sekali saja
python3 scripts/pasang-gambar.py

# 3. Periksa lalu simpan
npm run build
git add -A && git commit -m "feat: pasang gambar portfolio"
```

Skrip `scripts/pasang-gambar.py` melakukan semua ini otomatis:

- mencari berkas sumber berdasarkan nama, ekstensi apa pun (`.png`, `.jpeg`, `.webp`)
- membetulkan orientasi foto HP yang terbalik
- memotong ke rasio yang benar dari titik tengah, tanpa meregangkan gambar
- menurunkan kualitas bertahap sampai ukuran berkas di bawah batas
- menulis hasil ke `public/gambar/` dengan kode yang benar (P01, K01, S01, G01, ...)
- menampilkan laporan: mana yang berhasil, mana yang belum ada

Untuk logo, skrip memakai mode "pas" (gambar utuh dengan latar putih) agar logo tidak terpotong.
Untuk slot lain dipakai mode "potong" agar memenuhi seluruh bidang.

Prompt lengkap untuk AI pencari gambar ada di `docs/PROMPT-CARI-GAMBAR.md`.

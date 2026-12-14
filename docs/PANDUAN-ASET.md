# Panduan Aset Gambar

Semua gambar di bawah ini **masih placeholder** dan perlu diganti dengan foto asli.
Setelah mengganti file dengan nama yang sama, tidak perlu mengubah kode sama sekali.

## 1. Foto profil

| File | Ukuran | Rasio | Keterangan |
|---|---|---|---|
| `public/profil.jpg` | min. 400 × 400 px | 1 : 1 (persegi) | Wajah terlihat jelas, latar polos/terang, bukan selfie grup |

Tips: potong persegi di tengah wajah, kompres hingga < 200 KB.

## 2. Logo instansi

| File | Ukuran | Keterangan |
|---|---|---|
| `public/logo/uns.png` | 200 × 200 px | Logo Universitas Sebelas Maret, latar transparan |
| `public/logo/rushd.png` | 200 × 200 px | Logo SMA Unggulan RUSHD Sragen |
| `public/logo/jarpak.png` | 200 × 200 px | Logo Hibah Pembelajaran Berdampak / Jarpak |

Semua logo akan ditampilkan dalam lingkaran, jadi **gunakan gambar persegi dengan latar transparan**.

## 3. Kartu karya (section "Produk yang Saya Bangun")

| File | Ukuran | Rasio | Isi yang diharapkan |
|---|---|---|---|
| `public/karya/smart-room.jpg` | 1200 × 750 px | 16 : 10 | Tangkapan layar dashboard Smart Room (grafik suhu/kelembapan/kebisingan) |
| `public/karya/modul-ml.jpg` | 1200 × 750 px | 16 : 10 | Sampul modul "From Sensors to Web Apps" |
| `public/karya/modul-iot.jpg` | 1200 × 750 px | 16 : 10 | Sampul modul Mikrokontroler–Sensor–IoT |
| `public/karya/analisis-media.jpg` | 1200 × 750 px | 16 : 10 | Halaman sampul / cuplikan laporan analisis media pembelajaran |

Tips: gunakan `Win + Shift + S` (Windows) atau `Cmd + Shift + 4` (macOS) untuk tangkapan layar. Simpan sebagai JPG kualitas 80.

## 4. Foto bukti tiap kekuatan (section "Kekuatan Utama")

| File | Ukuran | Rasio | Isi yang diharapkan |
|---|---|---|---|
| `public/kekuatan/kekuatan-1.jpg` | 900 × 600 px | 3 : 2 | Foto/tangkapan layar proyek Smart Room (bukti *Technology System Builder*) |
| `public/kekuatan/kekuatan-2.jpg` | 900 × 600 px | 3 : 2 | Halaman modul ML atau foto saat menyusun modul (*Instructional Designer*) |
| `public/kekuatan/kekuatan-3.jpg` | 900 × 600 px | 3 : 2 | Foto bersama tim / rapat koordinasi (*Project Leader*) |
| `public/kekuatan/kekuatan-4.jpg` | 900 × 600 px | 3 : 2 | Tangkapan alur wizard 4 langkah (*Complexity Simplifier*) |
| `public/kekuatan/kekuatan-5.jpg` | 900 × 600 px | 3 : 2 | Tangkapan tabel hasil pengujian (*Evidence-driven*) |

## 5. Foto dokumentasi 8 kegiatan

| File | Kegiatan | Isi yang diharapkan |
|---|---|---|
| `public/kegiatan/kegiatan-1.jpg` | Penyusunan Modul Mikrokontroler–Sensor–IoT | Foto sesi penyusunan / sampul modul |
| `public/kegiatan/kegiatan-2.jpg` | Pembinaan Rutin Integrasi Mikrokontroler–Sensor–IoT | Foto siswa merangkai sensor |
| `public/kegiatan/kegiatan-3.jpg` | Penyusunan Situs Web Smart Room | Tangkapan layar atau foto saat mengembangkan situs |
| `public/kegiatan/kegiatan-4.jpg` | Pembinaan Rutin Penulisan Ilmiah | Foto sesi pembinaan menulis |
| `public/kegiatan/kegiatan-5.jpg` | Pelatihan Proyek Berbasis IoT | Foto siswa dengan proyek IoT |
| `public/kegiatan/kegiatan-6.jpg` | Penyusunan Machine Learning | Foto sesi pengolahan data / layar Google Colab |
| `public/kegiatan/kegiatan-7.jpg` | Penyusunan Modul Machine Learning | Foto penyusunan modul |
| `public/kegiatan/kegiatan-8.jpg` | Sosialisasi Hasil Machine Learning | Foto forum sosialisasi |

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
- membuat folder `logo/`, `karya/`, `kekuatan/`, `kegiatan/` bila belum ada
- menampilkan laporan: mana yang berhasil, mana yang belum ada

Untuk logo, skrip memakai mode "pas" (gambar utuh dengan latar putih) agar logo tidak terpotong.
Untuk slot lain dipakai mode "potong" agar memenuhi seluruh bidang.

Prompt lengkap untuk AI pencari gambar ada di `docs/PROMPT-CARI-GAMBAR.md`.

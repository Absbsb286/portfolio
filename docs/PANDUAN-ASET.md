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

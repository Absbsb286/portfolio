# Cara Mengubah Isi Website

Semua teks dan gambar website diambil dari dua tempat saja:

| Ingin mengubah | Buka ini |
|---|---|
| Teks, judul, deskripsi kartu | folder **`content/`** (.txt) |
| Gambar, foto, logo | folder **`public/gambar/`** (berkas berkode) |

Tidak perlu membuka atau menyunting berkas `.tsx` sama sekali.

---

## 1. Mengubah teks

Setiap bagian halaman punya berkas `.txt` sendiri di folder `content/`.

```
content/
├── 00-situs.txt            judul tab browser, deskripsi mesin pencari
├── 01-hero.txt             kartu paling atas (tagline, tombol, statistik)
├── 02-tentang.txt          paragraf Tentang
├── 03-brand.txt            personal brand statement, nilai, kompetensi
├── 04-kekuatan/            _bagian.txt + 5 kartu kekuatan
├── 05-bukti/               _bagian.txt + 5 kartu bukti
├── 06-karya/               _bagian.txt + 4 kartu karya
├── 07-kegiatan/            _bagian.txt + 8 kartu kegiatan
├── 08-peran/               _bagian.txt + 3 peran
├── 09-keahlian.txt         daftar keahlian
├── 10-refleksi/            _bagian.txt + 5 refleksi + _akhir.txt
├── 11-rencana/             _bagian.txt + 4 rencana
├── 12-pendidikan/          _bagian.txt + 2 pendidikan/mitra
├── 13-kontak.txt           kontak dan akun sosial
├── 14-program.txt          nama program, SDG, dosen pembimbing
└── 15-navigasi.txt         menu dock bawah
```

### Aturan penulisan berkas .txt

```ini
# Baris diawali pagar adalah komentar, tidak tampil di website.

judul = Technology System Builder      ← satu baris satu isian
isi = Membangun situs Smart Room ...   ← boleh panjang, satu baris penuh

[nilai.1]                              ← bagian bernomor, untuk kartu berderet
judul = Bagi siswa
isi = Siswa harus memegang alatnya sendiri.

[daftar]                               ← daftar berpoin
- Beranda
- Tentang
```

**Penting:**
- Tanda `=` adalah pemisah. Jangan pakai `=` di dalam teks yang ditampilkan.
- Baris judul bagian memakai kurung siku: `[nama.bagian]`.
- Daftar memakai tanda minus di depan: `- isi`.
- Teks setelah `=` boleh mengandung koma, titik, tanda Hubung, dan emoji.
- Untuk baris baru di dalam satu isian, tulis `\n`.

### Contoh: mengubah judul kartu kekuatan

Buka `content/04-kekuatan/01-technology-system-builder.txt`:

```ini
judul = Technology System Builder
```

Ganti menjadi:

```ini
judul = Pembangun Sistem Teknologi
```

Simpan. Selesai.

### Menambah kartu baru

Salin salah satu berkas bernomor di foldernya, misalnya
`content/04-kekuatan/05-evidence-driven-problem-solver.txt` →
`content/04-kekuatan/06-nama-baru.txt`, lalu ubah isinya.

Urutan kartu mengikuti nomor di awal nama berkas. Nomor `06` akan tampil
paling bawah.

### Menghapus kartu

Hapus berkasnya. Kartu hilang dari halaman.

---

## 2. Mengganti gambar

Semua gambar ada di `public/gambar/`, dinamai dengan **kode pendek**:

| Kode | Dipakai untuk | Ukuran yang disarankan |
|---|---|---|
| `P01` | foto profil (hero) | 400 × 400, persegi |
| `L01` | logo Universitas Sebelas Maret | 200 × 200, PNG transparan |
| `L02` | logo SMA Unggulan RUSHD | 200 × 200, PNG transparan |
| `L03` | logo Jarpak | 200 × 200, PNG transparan |
| `K01` | kartu karya: Situs Web Smart Room | 1200 × 750 |
| `K02` | kartu karya: Modul Machine Learning | 1200 × 750 |
| `K03` | kartu karya: Modul Mikrokontroler, Sensor, dan IoT | 1200 × 750 |
| `K04` | kartu karya: Analisis Dinamika Media Pembelajaran | 1200 × 750 |
| `S01`–`S05` | foto bukti kekuatan 01–05 | 900 × 600 |
| `G01`–`G08` | foto dokumentasi kegiatan 01–08 | 800 × 500 |

### Cara mengganti

1. Siapkan foto baru.
2. Namai dengan kode yang sama, misalnya `S01.jpg`.
3. Timpa berkas lama di `public/gambar/`.
4. Simpan. Selesai. Tidak ada kode yang perlu diubah.

**Ekstensi boleh berbeda.** Berkas `S01.png` juga terbaca, asalkan kodenya sama.
Bila ada dua berkas dengan kode sama, yang dipakai adalah `.jpg` lebih dulu,
lalu `.png`, `.webp`, `.avif`.

### Menambah gambar baru

Taruh berkas dengan kode baru di `public/gambar/`, misalnya `S06.jpg`, lalu
tulis `gambar = S06` di berkas kartu yang membutuhkannya
(`content/04-kekuatan/06-nama-baru.txt`).

---

## 3. Verifikasi di localhost sebelum push

```bash
npm run dev
```

Buka `http://localhost:3000`.

**Perubahan `.txt` dan gambar terbaca tanpa restart.** Cukup simpan berkasnya,
lalu segarkan halaman di browser (F5). Server dev memeriksa waktu ubah berkas
setiap kali halaman diminta.

Bila tampilan belum berubah juga, tekan **Ctrl+Shift+R** (muat paksa), karena
browser kadang menyimpan gambar lama di cache.

```bash
# setelah cocok semua
npm run build      # memastikan tidak ada yang rusak
git add -A
git commit -m "perbarui konten"
git push
```

Vercel akan otomatis membangun ulang setelah push ke `main`.

---

## 4. Bila ada yang salah

| Gejala | Sebab | Perbaikan |
|---|---|---|
| Teks tertulis `kunci` muncul di halaman | kunci di .txt salah ketik | periksa ejaan kunci, bandingkan dengan berkas lain |
| Kartu jadi kosong | berkas .txt tidak punya `judul` atau `isi` | lengkapi barisnya |
| Gambar tidak muncul | kode salah atau berkas tidak ada | pastikan nama berkas sama dengan kode di .txt |
| Tanda `=` ikut tampil | ada tanda `=` di dalam teks | tulis ulang tanpa `=` |
| Kartu dobel | dua berkas isinya sama | hapus salah satu |

### Memeriksa kode gambar yang tersedia

```bash
ls public/gambar
```

Menampilkan semua kode yang bisa dipakai.

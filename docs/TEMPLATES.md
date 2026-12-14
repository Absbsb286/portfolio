# TEMPLATES

Hasil riset template portfolio di GitHub, 2026-12-14.

Kriteria: desain tidak generik (bukan pola "Hi, I'm X 👋" + bento + ikon warna-warni), lisensi jelas, stack dekat dengan Next.js 16 + Tailwind 4, dan masih dirawat.

## Peringkat

| # | Repo | Stars | Lisensi | Stack | Catatan |
|---|---|---|---|---|---|
| 1 | [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com) | 2.4k | MIT | Next 16, Tailwind 4, shadcn/ui | Paling khas: grid editorial padat, tipografi presisi. Bukan template, jadi perlu banyak dibuang |
| 2 | [once-ui-system/magic-portfolio](https://github.com/once-ui-system/magic-portfolio) | 1.4k | CC BY-NC 4.0 | Next 16, Once UI | Template siap pakai, 5 gaya (Editorial, Swiss, dll). Non-komersial + wajib atribusi |
| 3 | [kremalicious/portfolio](https://github.com/kremalicious/portfolio) | 511 | MIT | Next.js, Tailwind | Minimalis Swiss, galeri karya jadi fokus utama |
| 4 | [nelsonlaidev/nelsonlai.dev](https://github.com/nelsonlaidev/nelsonlai.dev) | 842 | MIT | Next.js, Tailwind | Art direction kuat (tema laut "Seafold"), tapi terikat tema dan ilustrasi khusus |

## Detail

### 1. chanhdai.com

- Demo: https://chanhdai.com
- Kesan: seperti halaman majalah teknik. Tanpa hero besar, tanpa gradient ungu, tanpa ikon stiker. Isi langsung: profil, karya, tulisan, stack, pengalaman, penghargaan.
- Kelebihan: identitas visual kuat, MIT, stack sama persis dengan project ini, aktif dirawat.
- Kekurangan: ini situs pribadi orang lain, bukan template. Ada banyak route (blog, registry komponen, docs) yang harus dihapus. Konten tersebar di `src/app` dan `src/data`, bukan satu file config.
- Cocok untuk: portfolio yang terasa dibuat khusus, bukan hasil templat.

### 2. Magic Portfolio

- Demo: https://magic-portfolio-demo.vercel.app (gaya Editorial)
- Kesan: tipografi serif besar, latar krem, layout editorial. Terasa mahal tanpa efek berlebihan.
- Kelebihan: dibuat sebagai template, konten terpusat di `src/resources/content.tsx`, proyek dan blog berbasis MDX, lima aesthetic siap ganti, SEO dan OG image otomatis.
- Kekurangan: lisensi CC BY-NC 4.0, non-komersial dan wajib atribusi. Jika portfolio dipakai mencari klien, status komersialnya abu-abu. Butuh Node 20.9+.
- Cocok untuk: rilis cepat dengan kualitas desain tinggi.

### 3. kremalicious/portfolio

- Demo: https://matthiaskretschmann.com
- Kesan: grid Swiss dua kolom, tipografi tenang, warna pucat. Fokus pada gambar karya.
- Kelebihan: MIT, ringan, bersih.
- Kekurangan: struktur sederhana; halaman tentang, tulisan, dan detail proyek perlu dibuat sendiri.

### 4. nelsonlai.dev

- Demo: https://nelsonlai.dev
- Kesan: satu tema laut yang konsisten dari hero sampai footer, ilustrasi dan animasi halus.
- Kelebihan: MIT, sangat berani dan tidak generik.
- Kekurangan: seluruh identitas terikat tema laut; mengganti tema berarti membongkar hampir semua visual.

## Yang dihindari

- `bchiang7/v4` (8.3k stars): desain 2020, sudah terlalu sering ditiru.
- `cobiwave/simplefolio`, `codewithsadee/vcard-personal-portfolio`: pola template massal.
- `iAmCorey/coreychiu-portfolio-template`: contoh jelas gaya AI slop (emoji, ikon stiker, bento seragam).

## Rekomendasi

1. Ingin paling khas dan siap membongkar kode: **chanhdai.com**.
2. Ingin hasil mewah dengan pekerjaan paling sedikit: **Magic Portfolio** gaya Editorial.

Keputusan akhir menunggu pilihan pengguna.

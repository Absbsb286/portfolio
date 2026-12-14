# Adaptasi Humanizer untuk Bahasa Indonesia

Sumber: https://github.com/blader/humanizer (MIT, 80.4k bintang)

## Kenapa perlu diadaptasi

Skill aslinya dirancang untuk **prosa Inggris**. Aturannya mengasumsikan hal yang
tidak ada di Bahasa Indonesia, misalnya *curly quotation marks* (Bab 21) atau
daftar kata AI versi Inggris seperti *delve*, *tapestry*, *testament*.

Untuk portfolio berbahasa Indonesia, aturan yang **tetap berlaku** adalah yang
berkaitan dengan isi dan ritme:

| Aturan asli | Nama | Berlaku di versi Indonesia |
|---|---|---|
| 2 | One-line closers (kalimat penutup dramatis) | Ya |
| 5 | Arguing with no one | Ya |
| 6 | Forced triads (tiga serangkai dipaksakan) | Ya |
| 7 | Repeated sentence openings | Ya |
| 9 | Stacked qualifiers | Ya |
| 11 | Passive voice and missing subjects | Ya |
| 12 | Overused AI words | Ya, dengan daftar kata Indonesia |
| 13 | Inflated significance | Ya |
| 15 | Shallow -ing phrases | Ya (setara "dengan...") |
| 16 | Sales language | Ya |
| 23 | Knowledge-limit disclaimers | Ya |
| 24 | Heading repeated in first sentence | Ya |
| 25 | Writing about the document | Ya |
| 21 | Curly quotation marks | Tidak relevan |

## Daftar kata yang dicurigai di teks Indonesia

Kata yang sering muncul di tulisan hasil model dan terasa kosong:

> mendalam, krusial, esensial, holistik, sinergi, ekosistem (bila dipakai
> kiasan), transformatif, inovatif (tanpa bukti), solutif, komprehensif,
> optimalisasi (bila tanpa angka), memberdayakan, menginspirasi,
> merupakan bukti nyata, menjadi bukti dari, tidak hanya ... tetapi juga,
> di era digital ini, sangat penting untuk, mari kita

Ganti dengan angka, nama, tanggal, atau tindakan yang konkret.

## Prinsip pemakaian di repo ini

1. Teks tetap **jujur**: fakta, nama, tanggal, dan angka tidak boleh diubah.
2. Kekesalan pada "AI tells" tidak boleh menghilangkan isi laporan.
3. Kalimat pendek lebih baik daripada tiga klausa yang bertumpuk.
4. Setiap klaim harus tetap punya bukti — ini ketentuan tugas, bukan gaya.

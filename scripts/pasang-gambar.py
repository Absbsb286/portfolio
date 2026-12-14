#!/usr/bin/env python3
"""
Pasang gambar portfolio: potong, kompres, dan simpan ke public/gambar/.
Jalankan:  python3 scripts/pasang-gambar.py
Butuh   :  pip install --break-system-packages pillow

Berkas sumber boleh bernama kode (P01.jpg, S01.jpg, G03.jpg) atau nama panjang
(profil.jpg, kekuatan-1.jpg, kegiatan-3.jpg). Keduanya dikenali.
"""

import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow belum terpasang. Jalankan: pip install --break-system-packages pillow")

AKAR = Path(__file__).resolve().parent.parent
SUMBER = AKAR / "public" / "_sumber"
TUJUAN = AKAR / "public" / "gambar"

# kode berkas -> (lebar, tinggi, batas_kb, cara_potong, nama panjang)
#   cara_potong: "potong"  = isi penuh lalu crop tengah (untuk foto/tangkapan layar)
#                "pas"      = muat seluruh gambar, sisa diberi latar (untuk sampul/logo)
SPESIFIKASI = {
    "P01.jpg": (400,  400, 200, "potong", "profil"),
    "L01.png": (200,  200,  50, "pas",    "logo/uns"),
    "L02.png": (200,  200,  50, "pas",    "logo/rushd"),
    "L03.png": (200,  200,  50, "pas",    "logo/jarpak"),
    "K01.jpg": (1200, 750, 300, "potong", "karya/smart-room"),
    "K02.jpg": (1200, 750, 300, "potong", "karya/modul-ml"),
    "K03.jpg": (1200, 750, 300, "potong", "karya/modul-iot"),
    "K04.jpg": (1200, 750, 300, "potong", "karya/analisis-media"),
    "S01.jpg": (900,  600, 250, "potong", "kekuatan/kekuatan-1"),
    "S02.jpg": (900,  600, 250, "potong", "kekuatan/kekuatan-2"),
    "S03.jpg": (900,  600, 250, "potong", "kekuatan/kekuatan-3"),
    "S04.jpg": (900,  600, 250, "potong", "kekuatan/kekuatan-4"),
    "S05.jpg": (900,  600, 250, "potong", "kekuatan/kekuatan-5"),
    "G01.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-1"),
    "G02.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-2"),
    "G03.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-3"),
    "G04.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-4"),
    "G05.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-5"),
    "G06.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-6"),
    "G07.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-7"),
    "G08.jpg": (800,  500, 250, "potong", "kegiatan/kegiatan-8"),
}


def potong_tengah(gambar, lebar, tinggi):
    """Isi seluruh bidang lalu potong ke tengah, tanpa distorsi."""
    return ImageOps.fit(gambar, (lebar, tinggi), Image.LANCZOS, centering=(0.5, 0.5))


def pas_dalam_bingkai(gambar, lebar, tinggi, latar=(255, 255, 255)):
    """Muat seluruh gambar, sisa ruang diberi latar putih."""
    salinan = gambar.copy()
    salinan.thumbnail((lebar, tinggi), Image.LANCZOS)
    kanvas = Image.new("RGB", (lebar, tinggi), latar)
    posisi = ((lebar - salinan.width) // 2, (tinggi - salinan.height) // 2)
    if salinan.mode in ("RGBA", "LA", "P"):
        salinan = salinan.convert("RGBA")
        kanvas = kanvas.convert("RGBA")
        kanvas.paste(salinan, posisi, salinan)
        return kanvas.convert("RGB")
    kanvas.paste(salinan, posisi)
    return kanvas


def simpan(gambar, jalur, batas_kb, transparan=False):
    """Simpan sambil menurunkan kualitas sampai di bawah batas ukuran."""
    batas = batas_kb * 1024
    jalur.parent.mkdir(parents=True, exist_ok=True)

    if jalur.suffix.lower() == ".png":
        for tingkat in (6, 7, 8, 9):
            gambar.save(jalur, "PNG", optimize=True, compress_level=tingkat)
            if jalur.stat().st_size <= batas:
                return jalur.stat().st_size
        return jalur.stat().st_size

    for kualitas in (90, 85, 80, 75, 70, 65):
        gambar.save(jalur, "JPEG", quality=kualitas, optimize=True, progressive=True)
        if jalur.stat().st_size <= batas:
            return jalur.stat().st_size
    return jalur.stat().st_size


def cari_sumber(kode, nama_panjang):
    """Cari berkas sumber berdasarkan kode (P01) atau nama panjang (profil)."""
    calon_nama = {kode.lower(), Path(nama_panjang).name.lower()}
    for calon in SUMBER.rglob("*"):
        if calon.is_file() and calon.stem.lower() in calon_nama:
            return calon
    return None


def utama():
    if not SUMBER.exists():
        SUMBER.mkdir(parents=True)
        print(f"Folder sumber dibuat: {SUMBER}")
        print("Letakkan berkas gambar di sana, lalu jalankan ulang skrip ini.")
        return

    berhasil, gagal = [], []
    for nama, (lebar, tinggi, batas_kb, cara, nama_panjang) in SPESIFIKASI.items():
        sumber = cari_sumber(Path(nama).stem, nama_panjang)
        if sumber is None:
            gagal.append((nama, "berkas sumber tidak ditemukan"))
            continue

        try:
            gambar = Image.open(sumber)
            gambar = ImageOps.exif_transpose(gambar)  # betulkan orientasi foto HP

            if cara == "pas":
                hasil = pas_dalam_bingkai(gambar, lebar, tinggi)
            else:
                hasil = potong_tengah(gambar.convert("RGB"), lebar, tinggi)

            jalur = TUJUAN / nama
            ukuran = simpan(hasil, jalur, batas_kb)
            berhasil.append((nama, sumber.name, f"{ukuran // 1024} KB"))

        except Exception as kesalahan:
            gagal.append((nama, f"gagal diproses: {kesalahan}"))

    print("\n" + "=" * 66)
    print(f"  BERHASIL: {len(berhasil)} dari {len(SPESIFIKASI)}")
    print("=" * 66)
    for nama, asal, ukuran in berhasil:
        print(f"  OK     {nama:<10} <- {asal}  ({ukuran})")

    if gagal:
        print(f"\n  BELUM ADA: {len(gagal)}")
        for nama, alasan in gagal:
            print(f"  -      {nama:<10} {alasan}")

    print(f"\n  Selanjutnya: npm run build   lalu   git add -A")


if __name__ == "__main__":
    utama()

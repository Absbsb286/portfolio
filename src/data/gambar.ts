import fs from "node:fs";
import path from "node:path";

/**
 * Pencari gambar berkode di folder `public/gambar/`.
 *
 * Setiap berkas di sana dinamai dengan kode pendek, misalnya:
 *   public/gambar/P01.jpg   → foto profil
 *   public/gambar/S01.jpg   → bukti kekuatan nomor 01
 *
 * Berkas konten (.txt) cukup menulis kodenya, mis. `gambar = S01`.
 * Bila Anda mengganti isi berkas dengan nama yang sama, tampilan ikut berubah.
 * Bila kode tidak ditemukan, dipakai gambar cadangan di `public/`.
 */

const AKAR_GAMBAR = path.join(process.cwd(), "public", "gambar");

/** Ekstensi yang dicari, urut sesuai prioritas. */
const EKSTENSI = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"];

/** Peta kode → nama berkas. Disimpan di memori saat produksi. */
let peta: Record<string, string> | null = null;

function bangunPeta(): Record<string, string> {
  const hasil: Record<string, string> = {};
  if (!fs.existsSync(AKAR_GAMBAR)) return hasil;

  for (const nama of fs.readdirSync(AKAR_GAMBAR)) {
    if (nama.startsWith(".")) continue;
    const titik = nama.lastIndexOf(".");
    if (titik < 0) continue;

    const kode = nama.slice(0, titik).toUpperCase();
    const ekstensi = nama.slice(titik).toLowerCase();
    if (!EKSTENSI.includes(ekstensi)) continue;

    // utamakan ekstensi yang lebih awal di daftar
    const sebelumnya = hasil[kode];
    if (!sebelumnya) {
      hasil[kode] = nama;
      continue;
    }
    const ekstensiLama = sebelumnya
      .slice(sebelumnya.lastIndexOf("."))
      .toLowerCase();
    if (EKSTENSI.indexOf(ekstensi) < EKSTENSI.indexOf(ekstensiLama))
      hasil[kode] = nama;
  }

  return hasil;
}

/** Ambil peta kode; saat dev selalu dibaca ulang agar berkas baru dikenali. */
function ambilPeta(): Record<string, string> {
  if (process.env.NODE_ENV === "production") {
    if (!peta) peta = bangunPeta();
    return peta;
  }
  return bangunPeta();
}

/** Kembalikan alamat gambar untuk sebuah kode; `cadangan` bila tidak ada. */
export function gambar(kode: string | undefined, cadangan = ""): string {
  if (!kode) return cadangan;
  const bersih = kode.trim();
  if (!bersih) return cadangan;

  // kode berupa alamat lengkap atau path langsung: pakai apa adanya
  if (bersih.startsWith("/") || bersih.startsWith("http")) return bersih;

  const nama = ambilPeta()[bersih.toUpperCase()];
  return nama ? `/gambar/${nama}` : cadangan;
}

/** Daftar kode yang tersedia, dipakai untuk pemeriksaan saat build. */
export function daftarKode(): string[] {
  return Object.keys(ambilPeta()).sort();
}

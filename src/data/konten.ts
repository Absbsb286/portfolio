import fs from "node:fs";
import path from "node:path";

/**
 * Pembaca berkas konten (.txt) di folder `content/`.
 *
 * Format berkas:
 *   # komentar diawali tanda pagar
 *   kunci = nilai
 *
 *   [nama.bagian]
 *   kunci = nilai
 *
 *   [daftar]
 *   - satu
 *   - dua
 *
 * Berkas dibaca sekali saat halaman dibangun (build) dan saat dev server
 * berjalan. Menyimpan berkas .txt cukup untuk memperbarui tampilan.
 */

export type Bagian = {
  kunci: Record<string, string>;
  daftar: string[];
};

export type Berkas = {
  utama: Record<string, string>;
  bagian: Record<string, Bagian>;
};

const AKAR_KONTEN = path.join(process.cwd(), "content");

/** Ubah `\n` literal menjadi baris baru sungguhan. */
function rapikanNilai(nilai: string): string {
  return nilai.replace(/\\n/g, "\n").trim();
}

/** Baca satu berkas .txt menjadi objek kunci/nilai. */
export function baca(relatif: string): Berkas {
  const jalur = path.join(AKAR_KONTEN, relatif);
  const hasil: Berkas = { utama: {}, bagian: {} };

  if (!fs.existsSync(jalur)) return hasil;

  const isi = fs.readFileSync(jalur, "utf8");
  let bagianAktif = "";

  const pastikanBagian = (nama: string): Bagian => {
    if (!hasil.bagian[nama]) hasil.bagian[nama] = { kunci: {}, daftar: [] };
    return hasil.bagian[nama];
  };

  for (const barisMentah of isi.split(/\r?\n/)) {
    const baris = barisMentah.trim();
    if (!baris || baris.startsWith("#")) continue;

    // Judul bagian: [nama]
    const cocokBagian = baris.match(/^\[(.+)\]$/);
    if (cocokBagian) {
      bagianAktif = cocokBagian[1].trim();
      pastikanBagian(bagianAktif);
      continue;
    }

    // Item daftar: - nilai
    if (baris.startsWith("- ")) {
      const wadah = bagianAktif ? pastikanBagian(bagianAktif) : null;
      if (wadah) wadah.daftar.push(rapikanNilai(baris.slice(2)));
      continue;
    }

    // Pasangan kunci = nilai (pisah di tanda = pertama saja)
    const posisiSama = baris.indexOf("=");
    if (posisiSama > 0) {
      const kunci = baris.slice(0, posisiSama).trim();
      const nilai = rapikanNilai(baris.slice(posisiSama + 1));
      if (bagianAktif) pastikanBagian(bagianAktif).kunci[kunci] = nilai;
      else hasil.utama[kunci] = nilai;
    }
  }

  return hasil;
}

/**
 * Baca semua berkas bernomor di satu folder, urut sesuai nomor berkas.
 * Berkas yang namanya diawali garis bawah (mis. `_bagian.txt`) dilewati.
 */
export function bacaFolder(folder: string): Berkas[] {
  const jalurFolder = path.join(AKAR_KONTEN, folder);
  if (!fs.existsSync(jalurFolder)) return [];

  return fs
    .readdirSync(jalurFolder)
    .filter((nama) => nama.endsWith(".txt") && !nama.startsWith("_"))
    .sort()
    .map((nama) => baca(path.join(folder, nama)));
}

/** Ambil satu kunci dari berkas, dengan nilai cadangan bila kosong. */
export function ambil(berkas: Berkas, kunci: string, cadangan = ""): string {
  return berkas.utama[kunci] ?? cadangan;
}

/** Ambil daftar bernomor dari sebuah bagian, mis. bagian "statistik.1". */
export function kumpulanBagian(
  berkas: Berkas,
  awalan: string
): { nama: string; kunci: Record<string, string>; daftar: string[] }[] {
  return Object.entries(berkas.bagian)
    .filter(([nama]) => nama.startsWith(`${awalan}.`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([nama, isi]) => ({ nama, kunci: isi.kunci, daftar: isi.daftar }));
}

/** Pecah nilai bertanda pipa: "a | b | c" menjadi ["a", "b", "c"]. */
export function pecahPipa(nilai = ""): string[] {
  return nilai
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
}

import { Icons } from "@/components/icons";
import {
  HomeIcon,
  UserIcon,
  FingerprintIcon,
  SparklesIcon,
  CheckCircleIcon,
  FolderIcon,
  CalendarIcon,
  CompassIcon,
  MessageCircleIcon,
} from "lucide-react";
import fs from "node:fs";
import path from "node:path";
import { ambil, baca, bacaFolder, kumpulanBagian, pecahPipa } from "./konten";
import { gambar } from "./gambar";

/**
 * Data utama portfolio.
 *
 * SELURUH isi teks dibaca dari berkas .txt di folder `content/`:
 *   content/01-hero.txt         hero
 *   content/04-kekuatan/*.txt   kartu kekuatan
 *   content/07-kegiatan/*.txt   kartu kegiatan
 *   dst.
 *
 * Gambar dibaca dari folder `public/gambar/` memakai kode pendek (P01, S01, ...).
 * Ubah berkas .txt atau ganti gambar, lalu simpan: tampilan ikut berubah.
 * Tidak perlu menyentuh kode TypeScript sama sekali.
 *
 * Catatan cara kerja: data dimuat ulang otomatis bila ada berkas konten yang
 * berubah (dicek lewat waktu ubah berkas), sehingga saat `npm run dev` berjalan
 * perubahan .txt langsung terlihat cukup dengan menyegarkan halaman.
 */

// ── Peta ikon ───────────────────────────────────────────────────────────
const IKON_NAVIGASI: Record<string, typeof HomeIcon> = {
  beranda: HomeIcon,
  tentang: UserIcon,
  brand: FingerprintIcon,
  kekuatan: SparklesIcon,
  bukti: CheckCircleIcon,
  karya: FolderIcon,
  kegiatan: CalendarIcon,
  refleksi: CompassIcon,
  kontak: MessageCircleIcon,
};

const IKON_SOSIAL: Record<
  string,
  (p: React.HTMLAttributes<SVGElement>) => React.JSX.Element
> = {
  whatsapp: Icons.whatsapp,
  email: Icons.email,
  github: Icons.github,
  linkedin: Icons.linkedin,
  x: Icons.x,
  youtube: Icons.youtube,
  globe: Icons.globe,
  notion: Icons.notion,
  openai: Icons.openai,
};

// ── Sidik jari berkas konten ────────────────────────────────────────────
const AKAR_KONTEN = path.join(process.cwd(), "content");

/** Kumpulkan daftar berkas .txt beserta waktu ubahnya. */
function sidikKonten(): string {
  const potongan: string[] = [];

  const jelajah = (folder: string) => {
    if (!fs.existsSync(folder)) return;
    for (const nama of fs.readdirSync(folder)) {
      const penuh = path.join(folder, nama);
      const info = fs.statSync(penuh);
      if (info.isDirectory()) jelajah(penuh);
      else if (nama.endsWith(".txt")) potongan.push(`${penuh}:${info.mtimeMs}`);
    }
  };

  jelajah(AKAR_KONTEN);
  potongan.sort();
  return potongan.join("|");
}

/** Cache data; di produksi cukup sekali baca, saat dev dicek tiap perubahan. */
let memo: { sidik: string; isi: DataPortfolio } | null = null;
const modeProduksi = process.env.NODE_ENV === "production";

// ── Menyusun seluruh data dari berkas konten ────────────────────────────
function susunData(): DataPortfolio {
  const situs = baca("00-situs.txt");
  const hero = baca("01-hero.txt");
  const tentang = baca("02-tentang.txt");
  const brand = baca("03-brand.txt");
  const kekuatanBagian = baca("04-kekuatan/_bagian.txt");
  const buktiBagian = baca("05-bukti/_bagian.txt");
  const karyaBagian = baca("06-karya/_bagian.txt");
  const kegiatanBagian = baca("07-kegiatan/_bagian.txt");
  const peranBagian = baca("08-peran/_bagian.txt");
  const keahlian = baca("09-keahlian.txt");
  const refleksiBagian = baca("10-refleksi/_bagian.txt");
  const refleksiAkhirBerkas = baca("10-refleksi/_akhir.txt");
  const rencanaBagian = baca("11-rencana/_bagian.txt");
  const pendidikanBagian = baca("12-pendidikan/_bagian.txt");
  const kontak = baca("13-kontak.txt");
  const program = baca("14-program.txt");
  const navigasi = baca("15-navigasi.txt");

  const karya = bacaFolder("06-karya").map((b) => ({
    title: ambil(b, "judul"),
    href: ambil(b, "tujuan", "#"),
    dates: ambil(b, "tanggal"),
    description: ambil(b, "deskripsi"),
    technologies: pecahPipa(ambil(b, "teknologi")),
    links: [] as { icon: React.ReactNode; type: string; href: string }[],
    video: ambil(b, "video") || undefined,
    image: gambar(ambil(b, "gambar"), ""),
  }));

  return {
    name: ambil(situs, "nama"),
    namaPanggilan: ambil(hero, "nama_panggilan", "Fattah"),
    initials: ambil(hero, "inisial", "AF"),
    url: ambil(situs, "url"),
    location: ambil(situs, "lokasi", "Surakarta, Jawa Tengah"),
    locationLink: ambil(
      situs,
      "lokasi_tautan",
      "https://www.google.com/maps/place/Surakarta"
    ),
    role: ambil(hero, "peran"),
    tagline: ambil(hero, "tagline"),
    description: ambil(hero, "deskripsi") || ambil(situs, "deskripsi"),

    summary: ambil(tentang, "isi"),

    hero: {
      statistik: kumpulanBagian(hero, "statistik").map((b) => ({
        angka: b.kunci.angka ?? "",
        label: b.kunci.label ?? "",
      })),
      tombol: kumpulanBagian(hero, "tombol").map((b) => ({
        label: b.kunci.label ?? "",
        tujuan: b.kunci.tujuan ?? "#",
      })),
    },

    avatarUrl: gambar(ambil(hero, "foto"), ""),

    brand: {
      judul: ambil(brand, "judul", "Personal Brand Statement"),
      statement: ambil(brand, "statement"),
      paragraf: ambil(brand, "paragraf"),
      pembeda: ambil(brand, "pembeda"),
      nilai: kumpulanBagian(brand, "nilai").map((b) => ({
        judul: b.kunci.judul ?? "",
        isi: b.kunci.isi ?? "",
      })),
      kompetensi: brand.bagian.kompetensi?.daftar ?? [],
    },

    navbar: kumpulanBagian(navigasi, "tautan").map((b) => ({
      href: b.kunci.tujuan ?? "#",
      icon: IKON_NAVIGASI[(b.kunci.ikon ?? "beranda").toLowerCase()] ?? HomeIcon,
      label: b.kunci.label ?? "",
    })),

    contact: {
      email: ambil(kontak, "email"),
      tel: ambil(kontak, "telepon"),
      social: Object.fromEntries(
        kumpulanBagian(kontak, "sosial").map((b) => [
          b.kunci.nama ?? b.nama,
          {
            name: b.kunci.nama ?? "",
            url: b.kunci.url ?? "",
            icon: IKON_SOSIAL[(b.kunci.ikon ?? "globe").toLowerCase()] ?? Icons.globe,
            navbar: (b.kunci.di_navbar ?? "tidak").toLowerCase() === "ya",
          },
        ])
      ) as Record<
        string,
        {
          name: string;
          url: string;
          icon: (p: React.HTMLAttributes<SVGElement>) => React.JSX.Element;
          navbar: boolean;
        }
      >,
    },

    work: bacaFolder("08-peran").map((b) => ({
      company: ambil(b, "jabatan"),
      href: ambil(b, "tautan", "#"),
      badges: pecahPipa(ambil(b, "label", "")),
      location: ambil(b, "lokasi", ""),
      title: ambil(b, "judul"),
      logoUrl: gambar(ambil(b, "logo"), ""),
      start: ambil(b, "mulai"),
      end: ambil(b, "selesai"),
      description: ambil(b, "deskripsi"),
    })),

    education: bacaFolder("12-pendidikan").map((b) => ({
      school: ambil(b, "nama"),
      href: ambil(b, "tautan", "#"),
      degree: ambil(b, "gelar"),
      logoUrl: gambar(ambil(b, "logo"), ""),
      start: ambil(b, "mulai"),
      end: ambil(b, "selesai"),
    })),

    skills: (keahlian.bagian.daftar?.daftar ?? []).map((name) => ({ name })),

    kekuatan: bacaFolder("04-kekuatan").map((b) => ({
      nomor: ambil(b, "nomor"),
      judul: ambil(b, "judul"),
      tag: ambil(b, "tag"),
      ringkas: ambil(b, "ringkas"),
      isi: ambil(b, "isi"),
      bukti: ambil(b, "bukti"),
      gambar: gambar(ambil(b, "gambar"), ""),
    })),

    bukti: bacaFolder("05-bukti").map((b) => ({
      judul: ambil(b, "judul"),
      brand: ambil(b, "brand"),
      situasi: ambil(b, "situasi"),
      tindakan: ambil(b, "tindakan"),
      dampak: ambil(b, "dampak"),
    })),

    karya,

    /** Nama lain `karya` agar cocok dengan komponen bawaan template. */
    get projects() {
      return karya;
    },

    kegiatan: bacaFolder("07-kegiatan").map((b) => ({
      nomor: ambil(b, "nomor"),
      judul: ambil(b, "judul"),
      tanggal: ambil(b, "tanggal"),
      pj: ambil(b, "pj"),
      saya: ambil(b, "saya", "tidak").toLowerCase() === "ya",
      deskripsi: ambil(b, "deskripsi"),
      gambar: gambar(ambil(b, "gambar"), ""),
    })),

    refleksi: bacaFolder("10-refleksi").map((b) => ({
      nomor: ambil(b, "nomor"),
      judul: ambil(b, "judul"),
      isi: ambil(b, "isi"),
    })),

    rencana: bacaFolder("11-rencana").map((b) => ({
      nomor: ambil(b, "nomor"),
      judul: ambil(b, "judul"),
      isi: ambil(b, "isi"),
      target: ambil(b, "target"),
    })),

    refleksiAkhir: {
      pertanyaan: ambil(refleksiAkhirBerkas, "pertanyaan"),
      jawaban: ambil(refleksiAkhirBerkas, "jawaban"),
    },

    program: {
      nama: ambil(program, "nama"),
      id: ambil(program, "id"),
      judul: ambil(program, "judul"),
      mitra: ambil(program, "mitra"),
      skema: ambil(program, "skema"),
      pembimbing: ambil(program, "pembimbing"),
      sdgs: program.bagian.sdg?.daftar ?? [],
      rekognisi: ambil(program, "rekognisi"),
    },

    teks: {
      tentang: { judul: ambil(tentang, "judul", "Tentang") },

      brand: {
        labelNilai: ambil(brand, "label_nilai"),
        labelKompetensi: ambil(brand, "label_kompetensi"),
      },

      kekuatan: {
        label: ambil(kekuatanBagian, "label"),
        judul: ambil(kekuatanBagian, "judul"),
        intro: ambil(kekuatanBagian, "intro"),
      },

      bukti: {
        label: ambil(buktiBagian, "label"),
        judul: ambil(buktiBagian, "judul"),
        intro: ambil(buktiBagian, "intro"),
        labelSituasi: ambil(buktiBagian, "label_situasi", "Situasi"),
        labelTindakan: ambil(buktiBagian, "label_tindakan", "Tindakan"),
        labelDampak: ambil(buktiBagian, "label_dampak", "Dampak"),
      },

      karya: {
        label: ambil(karyaBagian, "label"),
        judul: ambil(karyaBagian, "judul"),
        intro: ambil(karyaBagian, "intro"),
      },

      kegiatan: {
        label: ambil(kegiatanBagian, "label"),
        judul: ambil(kegiatanBagian, "judul"),
        intro: ambil(kegiatanBagian, "intro"),
        tandaPj: ambil(kegiatanBagian, "tanda_pj", "Penanggung Jawab"),
        labelPj: ambil(kegiatanBagian, "label_pj", "PJ"),
      },

      peran: {
        judul: ambil(peranBagian, "judul", "Peran & Kontribusi"),
      },

      keahlian: { judul: ambil(keahlian, "judul", "Keahlian") },

      refleksi: {
        label: ambil(refleksiBagian, "label"),
        judul: ambil(refleksiBagian, "judul"),
        intro: ambil(refleksiBagian, "intro"),
        labelAkhir: ambil(refleksiAkhirBerkas, "label"),
      },

      rencana: {
        label: ambil(rencanaBagian, "label"),
        judul: ambil(rencanaBagian, "judul"),
        intro: ambil(rencanaBagian, "intro"),
      },

      pendidikan: {
        judul: ambil(pendidikanBagian, "judul", "Pendidikan & Mitra"),
      },

      kontak: {
        label: ambil(kontak, "label"),
        judul: ambil(kontak, "judul"),
        isi: ambil(kontak, "isi"),
        tombolEmail: ambil(kontak, "tombol_email"),
        tombolWhatsapp: ambil(kontak, "tombol_whatsapp"),
      },

      navigasi: { labelTema: ambil(navigasi, "label_tema", "Theme") },

      program: {
        labelPembimbing: ambil(program, "label_pembimbing", "Dosen pembimbing"),
      },
    },

    situs: {
      nama: ambil(situs, "nama"),
      url: ambil(situs, "url"),
      akhiranJudul: ambil(situs, "akhiran_judul", "Portfolio Personal Branding"),
      deskripsi: ambil(situs, "deskripsi") || ambil(hero, "deskripsi"),
      kataKunci: pecahPipa(ambil(situs, "kata_kunci")),
    },
  };
}

// ── Tipe data ───────────────────────────────────────────────────────────
type DataPortfolio = {
  name: string;
  namaPanggilan: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  role: string;
  tagline: string;
  description: string;
  summary: string;
  hero: {
    statistik: { angka: string; label: string }[];
    tombol: { label: string; tujuan: string }[];
  };
  avatarUrl: string;
  brand: {
    judul: string;
    statement: string;
    paragraf: string;
    pembeda: string;
    nilai: { judul: string; isi: string }[];
    kompetensi: string[];
  };
  navbar: { href: string; icon: typeof HomeIcon; label: string }[];
  contact: {
    email: string;
    tel: string;
    social: Record<
      string,
      {
        name: string;
        url: string;
        icon: (p: React.HTMLAttributes<SVGElement>) => React.JSX.Element;
        navbar: boolean;
      }
    >;
  };
  work: {
    company: string;
    href: string;
    badges: string[];
    location: string;
    title: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string;
  }[];
  education: {
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    start: string;
    end: string;
  }[];
  skills: { name: string }[];
  kekuatan: {
    nomor: string;
    judul: string;
    tag: string;
    ringkas: string;
    isi: string;
    bukti: string;
    gambar: string;
  }[];
  bukti: {
    judul: string;
    brand: string;
    situasi: string;
    tindakan: string;
    dampak: string;
  }[];
  karya: {
    title: string;
    href: string;
    dates: string;
    description: string;
    technologies: string[];
    links: { icon: React.ReactNode; type: string; href: string }[];
    video?: string;
    image: string;
  }[];
  readonly projects: {
    title: string;
    href: string;
    dates: string;
    description: string;
    technologies: string[];
    links: { icon: React.ReactNode; type: string; href: string }[];
    video?: string;
    image: string;
  }[];
  kegiatan: {
    nomor: string;
    judul: string;
    tanggal: string;
    pj: string;
    saya: boolean;
    deskripsi: string;
    gambar: string;
  }[];
  refleksi: { nomor: string; judul: string; isi: string }[];
  rencana: { nomor: string; judul: string; isi: string; target: string }[];
  refleksiAkhir: { pertanyaan: string; jawaban: string };
  program: {
    nama: string;
    id: string;
    judul: string;
    mitra: string;
    skema: string;
    pembimbing: string;
    sdgs: string[];
    rekognisi: string;
  };
  teks: {
    tentang: { judul: string };
    brand: { labelNilai: string; labelKompetensi: string };
    kekuatan: { label: string; judul: string; intro: string };
    bukti: {
      label: string;
      judul: string;
      intro: string;
      labelSituasi: string;
      labelTindakan: string;
      labelDampak: string;
    };
    karya: { label: string; judul: string; intro: string };
    kegiatan: {
      label: string;
      judul: string;
      intro: string;
      tandaPj: string;
      labelPj: string;
    };
    peran: { judul: string };
    keahlian: { judul: string };
    refleksi: { label: string; judul: string; intro: string; labelAkhir: string };
    rencana: { label: string; judul: string; intro: string };
    pendidikan: { judul: string };
    kontak: {
      label: string;
      judul: string;
      isi: string;
      tombolEmail: string;
      tombolWhatsapp: string;
    };
    navigasi: { labelTema: string };
    program: { labelPembimbing: string };
  };
  situs: {
    nama: string;
    url: string;
    akhiranJudul: string;
    deskripsi: string;
    kataKunci: string[];
  };
};

// ── Memuat data (dengan pemeriksaan perubahan berkas) ───────────────────
function muat(): DataPortfolio {
  if (memo && (modeProduksi || memo.sidik === sidikKonten())) return memo.isi;

  const isi = susunData();
  memo = { sidik: modeProduksi ? "" : sidikKonten(), isi };
  return isi;
}

/** Bungkus objek agar dibaca ulang setiap kali diakses (saat dev). */
function hidup<T extends object>(pabrik: () => T): T {
  return new Proxy({} as T, {
    get(_sasaran, kunci) {
      const nilai = Reflect.get(pabrik(), kunci);
      return typeof nilai === "function" ? nilai.bind(pabrik()) : nilai;
    },
    has(_sasaran, kunci) {
      return Reflect.has(pabrik(), kunci);
    },
    ownKeys() {
      return Reflect.ownKeys(pabrik());
    },
    getOwnPropertyDescriptor(_sasaran, kunci) {
      const d = Object.getOwnPropertyDescriptor(pabrik(), kunci);
      return d ? { ...d, configurable: true } : undefined;
    },
  });
}

const data = hidup(() => muat());

/** Seluruh isi portfolio; dibaca dari berkas di `content/`. */
export const DATA: DataPortfolio = data;

/** Semua label dan judul bagian yang tampil di layar. */
export const TEKS = hidup(() => muat().teks);

/** Identitas situs untuk judul tab dan deskripsi mesin pencari. */
export const SITUS = hidup(() => muat().situs);

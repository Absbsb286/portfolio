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

/**
 * Data utama portfolio.
 *
 * Seluruh isi di bawah ini disusun dari dokumen kegiatan Hibah Pembelajaran
 * Berdampak (Jarpak) ID 2652 di SMA Unggulan RUSHD Sragen.
 *
 * Ubah teks di file ini untuk memperbarui isi website. Bagian yang bertanda
 * [ISI MANUAL] harus dilengkapi sendiri oleh pemilik portfolio.
 */
export const DATA = {
  // ── Identitas ──────────────────────────────────────────────────────────
  name: "Abdul Fattah Nagata Jaya Negara",
  namaPanggilan: "Fattah",
  initials: "AF",
  url: "https://portfolio-absbsb286.vercel.app", // [ISI MANUAL] ganti bila domain berbeda
  location: "Surakarta, Jawa Tengah",
  locationLink: "https://www.google.com/maps/place/Surakarta",
  role: "Calon Guru Fisika · Ketua Tim Hibah Jarpak 2652",
  tagline: "Membangun Infrastruktur Digital untuk Pembelajaran",

  description:
    "Calon guru fisika yang percaya bahwa literasi teknologi tidak cukup diajarkan lewat ceramah — jadi saya membangun sistemnya.",

  // Ringkasan singkat (mendukung Markdown).
  summary:
    "Saya mahasiswa Pendidikan Fisika FKIP Universitas Sebelas Maret dan **Ketua Pelaksana** tim Hibah Pembelajaran Berdampak (Jarpak) ID 2652 di SMA Unggulan RUSHD Sragen. Selama lima bulan, tim kami menyusun modul mikrokontroler–sensor–IoT, membangun situs **Smart Room**, dan mengembangkan modul *machine learning* untuk siswa SMA. Fokus saya sederhana: menerjemahkan teknologi yang rumit menjadi pengalaman belajar yang benar-benar bisa dipakai siswa.",

  hero: {
    // Kalimat pembuka pada bagian hero.
    pembuka: "Halo, saya Fattah",
    // Tiga angka ringkas yang ditampilkan di bawah hero.
    statistik: [
      { angka: "5", label: "bulan pendampingan" },
      { angka: "8", label: "program kerja" },
      { angka: "3", label: "produk digital" },
    ],
  },

  avatarUrl: "/profil.jpg", // [ISI MANUAL] foto profil rasio 1:1

  // ── Personal brand statement (Poin 2 tugas) ─────────────────────────────
  brand: {
    judul: "Personal Brand Statement",
    statement:
      "Saya ingin dikenal sebagai calon guru fisika yang membangun infrastruktur pembelajaran digital: merancang sistem, menyusun modul, dan memimpin tim agar teknologi benar-benar sampai ke tangan siswa.",
    paragraf:
      "Bagi saya, teknologi dalam pendidikan bukan tujuan, melainkan jembatan. Sensor yang membaca suhu ruang kelas tidak bernilai jika siswa tidak tahu cara memaknainya; modul yang rapi tidak berguna jika tidak pernah dipakai. Karena itu setiap pekerjaan saya diakhiri dengan pertanyaan yang sama: apakah ini membuat siswa lebih mampu berpikir dan memecahkan masalah?",
    pembeda:
      "Yang membedakan saya bukan kemampuan memakai teknologi, melainkan kemampuan membangun, menguji, dan mempertanggungjawabkannya bersama tim.",
    nilai: [
      {
        judul: "Bagi siswa",
        isi: "Teknologi harus bisa dicoba sendiri, bukan hanya ditonton.",
      },
      {
        judul: "Bagi guru pamong",
        isi: "Setiap program punya panduan dan bukti, sehingga mudah dilanjutkan.",
      },
      {
        judul: "Bagi warga sekolah",
        isi: "Inovasi harus meninggalkan sistem yang tetap berjalan setelah kami selesai.",
      },
    ],
    kompetensi: [
      "Perancangan sistem IoT & web",
      "Pengembangan modul ajar",
      "Kepemimpinan proyek",
      "Dokumentasi & pengujian",
    ],
  },

  // ── Navigasi dock bawah ────────────────────────────────────────────────
  // Dock bawah: 8 ikon agar tidak melebihi lebar layar ponsel.
  navbar: [
    { href: "/#hero", icon: HomeIcon, label: "Beranda" },
    { href: "/#tentang", icon: UserIcon, label: "Tentang" },
    { href: "/#brand", icon: FingerprintIcon, label: "Brand" },
    { href: "/#kekuatan", icon: SparklesIcon, label: "Kekuatan" },
    { href: "/#bukti", icon: CheckCircleIcon, label: "Bukti" },
    { href: "/#karya", icon: FolderIcon, label: "Karya" },
    { href: "/#kegiatan", icon: CalendarIcon, label: "Kegiatan" },
    { href: "/#refleksi", icon: CompassIcon, label: "Refleksi" },
    { href: "/#kontak", icon: MessageCircleIcon, label: "Kontak" },
  ],

  // ── Kontak ─────────────────────────────────────────────────────────────
  contact: {
    email: "abdulfattahn@student.uns.ac.id",
    tel: "+6283838324369",
    social: {
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/6283838324369",
        icon: Icons.whatsapp,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:abdulfattahn@student.uns.ac.id",
        icon: Icons.email,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        // [ISI MANUAL] ganti dengan URL profil LinkedIn kamu
        url: "https://www.linkedin.com/",
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Absbsb286",
        icon: Icons.github,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        // [ISI MANUAL] ganti dengan akun Instagram kamu
        url: "https://www.instagram.com/",
        icon: Icons.globe,
        navbar: false,
      },
    },
  },

  // ── Peran & kontribusi (accordion) ─────────────────────────────────────
  work: [
    {
      company: "Ketua Pelaksana Tim Hibah Jarpak 2652",
      href: "https://fkip.uns.ac.id",
      badges: ["Kepemimpinan"],
      location: "SMA Unggulan RUSHD, Sragen",
      title: "Penguatan Kompetensi Machine Learning Berbasis Mikrokontroler & IoT",
      logoUrl: "/logo/jarpak.png",
      start: "Agustus 2026",
      end: "Desember 2026",
      description:
        "Memimpin tim 5 mahasiswa dengan 8 program kerja selama 5 bulan. Menyusun pembagian penanggung jawab, jadwal pelaksanaan, dan pelacakan capaian luaran. Mengoordinasikan komunikasi dengan sekolah mitra dan dosen pembimbing. Hasil: seluruh program terlaksana dan luaran utama (modul mikrokontroler–sensor–IoT serta situs Smart Room) tercapai penuh.",
    },
    {
      company: "Penanggung Jawab Situs Web Smart Room",
      href: "https://github.com/Absbsb286",
      badges: ["Pengembangan Sistem"],
      location: "SMA Unggulan RUSHD, Sragen",
      title: "Program percontohan IoT untuk pemantauan & kendali ruangan",
      logoUrl: "/logo/jarpak.png",
      start: "September 2026",
      end: "Oktober 2026",
      description:
        "Merancang dan membangun situs Smart Room berbasis Next.js, TypeScript, dan Tailwind di sisi antarmuka, serta Node.js, Supabase, MQTT, dan Socket.IO di sisi data. Fiturnya mencakup pemantauan suhu, kelembapan, gas, kebisingan, dan gerakan secara waktu nyata, kendali perangkat ruangan dari jarak jauh, rekomendasi pengawatan, serta pembuatan kode otomatis. Diuji secara fungsional, keamanan, dan kinerja sebelum diserahkan sebagai acuan proyek siswa.",
    },
    {
      company: "Penanggung Jawab Modul Machine Learning",
      href: "#",
      badges: ["Desain Pembelajaran"],
      location: "SMA Unggulan RUSHD, Sragen",
      title: "Modul 'From Sensors to Web Apps' untuk siswa Fase F",
      logoUrl: "/logo/jarpak.png",
      start: "Oktober 2026",
      end: "November 2026",
      description:
        "Menyusun modul 7 bab dengan alokasi 32 jam pelajaran untuk kelas XI–XII. Materi dimulai dari data sensor, pengolahan dengan Python dan Google Colab, regresi linear, klasifikasi, hingga penerapan model ke aplikasi web. Setiap bab dilengkapi tujuan pembelajaran, analogi sehari-hari, contoh perhitungan, praktikum, cek pemahaman, dan rangkuman.",
    },
  ],

  // ── Pendidikan ─────────────────────────────────────────────────────────
  education: [
    {
      school: "Universitas Sebelas Maret",
      href: "https://uns.ac.id",
      degree: "S1 Pendidikan Fisika, FKIP · NIM K2324022",
      logoUrl: "/logo/uns.png",
      start: "2024",
      end: "Sekarang",
    },
    {
      school: "SMA Unggulan RUSHD Sragen",
      href: "#",
      degree: "Mitra kegiatan asistensi mengajar (MBKM)",
      logoUrl: "/logo/rushd.png",
      start: "2026",
      end: "2026",
    },
  ],

  // ── Keahlian ───────────────────────────────────────────────────────────
  skills: [
    { name: "Next.js" },
    { name: "React" },
    { name: "TypeScript" },
    { name: "Tailwind CSS" },
    { name: "Node.js" },
    { name: "Supabase" },
    { name: "MQTT / IoT" },
    { name: "Python" },
    { name: "Google Colab" },
    { name: "scikit-learn" },
    { name: "ESP32" },
    { name: "Desain Modul Ajar" },
  ],

  // ── Kekuatan utama (Poin 3 tugas) ──────────────────────────────────────
  kekuatan: [
    {
      nomor: "01",
      judul: "Technology System Builder",
      ringkas: "Membangun sistem digital yang utuh, bukan sekadar memakai alat.",
      isi: "Merancang dan membangun situs Smart Room dari antarmuka hingga basis data: pemantauan lima parameter ruangan secara waktu nyata, kendali perangkat dari jarak jauh, rekomendasi pengawatan, dan pembuatan kode otomatis. Sistem telah diluncurkan dan digunakan sebagai acuan proyek siswa.",
      bukti: "Bukti: Situs Smart Room terverifikasi fungsional, keamanan, dan kinerjanya.",
      gambar: "/kekuatan/kekuatan-1.jpg",
      tag: "Pengembangan sistem",
    },
    {
      nomor: "02",
      judul: "Instructional Designer",
      ringkas: "Menyusun bahan ajar yang bisa dipakai tanpa prasyarat teknis.",
      isi: "Menyusun modul machine learning 7 bab / 32 jam pelajaran dengan analogi sehari-hari, kode pendek berkomentar, dan dua jalur praktikum (perangkat nyata atau data contoh). Turut menyusun modul mikrokontroler–sensor–IoT yang telah divalidasi sebelum digunakan.",
      bukti: "Bukti: Modul 'From Sensors to Web Apps' siap dipakai lintas mata pelajaran.",
      gambar: "/kekuatan/kekuatan-2.jpg",
      tag: "Desain pembelajaran",
    },
    {
      nomor: "03",
      judul: "Project Leader",
      ringkas: "Menjaga delapan program kerja tetap selaras dan selesai.",
      isi: "Memimpin tim lima mahasiswa: menetapkan penanggung jawab tiap kegiatan, menyusun jadwal, memantau capaian luaran, dan menjaga komunikasi dengan sekolah mitra serta dosen pembimbing selama lima bulan pelaksanaan.",
      bukti: "Bukti: Seluruh program terlaksana; luaran utama tercapai penuh.",
      gambar: "/kekuatan/kekuatan-3.jpg",
      tag: "Kepemimpinan",
    },
    {
      nomor: "04",
      judul: "Complexity Simplifier",
      ringkas: "Merancang antarmuka agar teknologi rumit tetap bisa dipakai siswa.",
      isi: "Menerjemahkan konfigurasi sensor dan perangkat menjadi alur empat langkah yang terpandu, termasuk pengaturan ambang batas dan alur uji coba. Tujuannya satu: siswa SMA dapat merancang sistem pemantauannya sendiri tanpa menulis kode dari nol.",
      bukti: "Bukti: Alur wizard, ambang batas, dan uji coba terdokumentasi.",
      gambar: "/kekuatan/kekuatan-4.jpg",
      tag: "UX untuk pendidikan",
    },
    {
      nomor: "05",
      judul: "Evidence-driven Problem Solver",
      ringkas: "Membuktikan kualitas dengan pengujian, bukan dengan klaim.",
      isi: "Menjalankan pengujian fungsional, pengujian keamanan, serta pengujian kinerja dan keandalan, lalu mendokumentasikan hasilnya. Ketika kendala muncul — sensor rusak, jaringan tidak stabil, siswa kesulitan perangkat lunak referensi — solusi dicari dan dicatat, bukan dihindari.",
      bukti: "Bukti: Bab hasil pengujian pada laporan produk Smart Room.",
      gambar: "/kekuatan/kekuatan-5.jpg",
      tag: "Berbasis bukti",
    },
  ],

  // ── Bukti personal branding (Poin 5 tugas) ────────────────────────────
  bukti: [
    {
      judul: "Membangun acuan proyek IoT yang belum ada di sekolah mitra",
      brand: "Technology System Builder",
      situasi:
        "Siswa diminta membuat proyek berbasis mikrokontroler, tetapi sekolah belum memiliki contoh sistem nyata yang bisa ditiru.",
      tindakan:
        "Merancang dan membangun situs Smart Room terintegrasi sensor dan IoT, lengkap dengan pemantauan waktu nyata, kendali perangkat, rekomendasi pengawatan, dan kode otomatis.",
      dampak:
        "Situs selesai dan diluncurkan, lalu dijadikan acuan siswa dalam menyusun proyek mikrokontroler mereka sendiri.",
    },
    {
      judul: "Menyederhanakan kecerdasan buatan agar bisa dipelajari siswa SMA",
      brand: "Instructional Designer",
      situasi:
        "Machine learning dianggap materi yang menuntut matematika lanjut, sehingga sulit dipahami siswa sekolah menengah.",
      tindakan:
        "Menyusun modul 7 bab dengan alur utuh: data sensor, pengolahan Python, model sederhana, pengujian model, hingga dibungkus menjadi aplikasi web.",
      dampak:
        "Modul siap digunakan sebagai bahan belajar mandiri maupun terbimbing, dengan praktikum yang tetap bisa dijalankan meski laboratorium terbatas.",
    },
    {
      judul: "Menjaga delapan program kerja tetap berjalan dalam lima bulan",
      brand: "Project Leader",
      situasi:
        "Delapan kegiatan dengan penanggung jawab berbeda, lima anggota tim, dan target luaran yang harus terlacak.",
      tindakan:
        "Menyusun pembagian penanggung jawab, jadwal pelaksanaan, serta memantau capaian setiap luaran secara berkala.",
      dampak:
        "Seluruh program terlaksana sesuai jadwal dan luaran utama tercapai penuh, tanpa ada kegiatan yang tertinggal.",
    },
    {
      judul: "Merancang antarmuka yang bisa dipakai tanpa latar belakang teknis",
      brand: "Complexity Simplifier",
      situasi:
        "Konfigurasi sensor dan perangkat terlalu rumit jika siswa harus menulis kode dari awal.",
      tindakan:
        "Merancang alur terpandu empat langkah, pengaturan ambang batas, dan alur uji coba pada situs.",
      dampak:
        "Siswa dapat merancang sistem pemantauan sederhana sendiri, dan alur kerjanya terdokumentasi dengan jelas.",
    },
    {
      judul: "Menjawab kendala lapangan tanpa menurunkan target",
      brand: "Evidence-driven Problem Solver",
      situasi:
        "Kegiatan terhambat sensor rusak, jaringan internet tidak stabil, keterbatasan waktu pembelajaran, dan kesulitan perangkat lunak pengelola referensi.",
      tindakan:
        "Menyesuaikan materi, mengganti perangkat, memilih lokasi dengan jaringan lebih baik, serta memberikan pendampingan teknis langsung.",
      dampak:
        "Kegiatan tetap berjalan sesuai jadwal dan target luaran tidak diturunkan.",
    },
  ],

  // ── Karya & produk (bukti nyata) ──────────────────────────────────────
  karya: [
    {
      title: "Situs Web Smart Room",
      href: "#kegiatan",
      dates: "Sep – Okt 2026",
      description:
        "Pemantauan suhu, kelembapan, gas, kebisingan, dan gerakan secara waktu nyata, dilengkapi kendali perangkat ruangan, rekomendasi pengawatan, dan pembuatan kode otomatis.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Supabase", "MQTT", "Socket.IO"],
      links: [],
      video: undefined as string | undefined,
      image: "/karya/smart-room.jpg", // [ISI MANUAL] tangkapan layar dashboard
    },
    {
      title: "Modul Machine Learning",
      href: "#kegiatan",
      dates: "Okt – Nov 2026",
      description:
        "“From Sensors to Web Apps” — 7 bab, 32 jam pelajaran untuk Fase F kelas XI–XII. Dari data sensor, Python dan Google Colab, regresi, klasifikasi, hingga aplikasi web.",
      technologies: ["Python", "Google Colab", "scikit-learn", "ESP32"],
      links: [],
      video: undefined as string | undefined,
      image: "/karya/modul-ml.jpg", // [ISI MANUAL] sampul modul
    },
    {
      title: "Modul Mikrokontroler–Sensor–IoT",
      href: "#kegiatan",
      dates: "Agu 2026",
      description:
        "Panduan praktik lima sensor: intensitas cahaya BH1750, suhu–kelembapan DHT11/DHT22, kebisingan KY-037 dan GY-MAX4466, serta polutan MQ-135. Telah divalidasi sebelum dipakai.",
      technologies: ["Arduino", "Sensor", "IoT", "Modul Ajar"],
      links: [],
      video: undefined as string | undefined,
      image: "/karya/modul-iot.jpg", // [ISI MANUAL] sampul modul
    },
    {
      title: "Analisis Dinamika Media Pembelajaran",
      href: "#kegiatan",
      dates: "Des 2026",
      description:
        "Kajian literatur media pembelajaran fisika 2016–2026, dilengkapi observasi kelas, wawancara guru, survei siswa, dan rekomendasi perbaikan pemanfaatan media.",
      technologies: ["Kajian Literatur", "Observasi", "Evaluasi"],
      links: [],
      video: undefined as string | undefined,
      image: "/karya/analisis-media.jpg", // [ISI MANUAL] tangkapan halaman laporan
    },
  ],

  // ── Dokumentasi kegiatan MBKM (Poin 4 tugas) ──────────────────────────
  kegiatan: [
    {
      nomor: "01",
      judul: "Penyusunan Modul Mikrokontroler–Sensor–IoT",
      tanggal: "10 – 28 Agustus 2026",
      pj: "Muhammad Afif Al Ayyubi",
      saya: false,
      deskripsi:
        "Menyusun panduan praktik lima jenis sensor sebagai fondasi pembelajaran fisika berbasis teknologi.",
      gambar: "/kegiatan/kegiatan-1.jpg",
    },
    {
      nomor: "02",
      judul: "Pembinaan Rutin Integrasi Mikrokontroler–Sensor–IoT",
      tanggal: "25 September – 20 November 2026",
      pj: "Naufal Rafi Radhiansyah",
      saya: false,
      deskripsi:
        "Pendampingan rutin tiga hari dalam sepekan: prinsip kerja mikrokontroler, pemrograman, dan integrasi sensor.",
      gambar: "/kegiatan/kegiatan-2.jpg",
    },
    {
      nomor: "03",
      judul: "Penyusunan Situs Web Smart Room",
      tanggal: "25 September – 26 Oktober 2026",
      pj: "Abdul Fattah Nagata Jaya Negara",
      saya: true,
      deskripsi:
        "Membangun program percontohan IoT: pemantauan ruangan, kendali perangkat, dan kode otomatis.",
      gambar: "/kegiatan/kegiatan-3.jpg",
    },
    {
      nomor: "04",
      judul: "Pembinaan Rutin Penulisan Ilmiah",
      tanggal: "2 Oktober – 20 November 2026",
      pj: "Wardah Aulia",
      saya: false,
      deskripsi:
        "Melatih siswa menelusuri literatur, menelaah kritis, mengelola referensi, dan menyusun esai ilmiah.",
      gambar: "/kegiatan/kegiatan-4.jpg",
    },
    {
      nomor: "05",
      judul: "Pelatihan Proyek Berbasis IoT",
      tanggal: "13 – 30 Oktober 2026",
      pj: "Sahlani Alifia Majid",
      saya: false,
      deskripsi:
        "Siswa merancang sistem pemantauan lingkungan sendiri sebagai proyek berbasis IoT.",
      gambar: "/kegiatan/kegiatan-5.jpg",
    },
    {
      nomor: "06",
      judul: "Penyusunan Machine Learning",
      tanggal: "30 Oktober – 20 November 2026",
      pj: "Naufal Rafi Radhiansyah",
      saya: false,
      deskripsi:
        "Mengolah data mentah sensor menjadi kumpulan data siap latih, lalu membangun model prediksi kondisi lingkungan.",
      gambar: "/kegiatan/kegiatan-6.jpg",
    },
    {
      nomor: "07",
      judul: "Penyusunan Modul Machine Learning",
      tanggal: "30 Oktober – 20 November 2026",
      pj: "Abdul Fattah Nagata Jaya Negara",
      saya: true,
      deskripsi:
        "Menulis modul 7 bab agar kecerdasan buatan dapat dipelajari bertahap oleh siswa sekolah menengah.",
      gambar: "/kegiatan/kegiatan-7.jpg",
    },
    {
      nomor: "08",
      judul: "Sosialisasi Hasil Machine Learning",
      tanggal: "27 November 2026",
      pj: "Wardah Aulia",
      saya: false,
      deskripsi:
        "Memperkenalkan manfaat, peluang, dan tantangan kecerdasan buatan kepada guru serta siswa.",
      gambar: "/kegiatan/kegiatan-8.jpg",
    },
  ],

  // ── Refleksi perkembangan diri (Poin 6 tugas) ─────────────────────────
  refleksi: [
    {
      nomor: "01",
      judul: "Memimpin bukan berarti mengerjakan semuanya",
      isi: "Sebagai ketua, saya belajar bahwa tugas utama bukan menyelesaikan pekerjaan orang lain, melainkan memastikan setiap orang tahu apa yang harus dikerjakan dan kapan. Pembagian penanggung jawab per kegiatan membuat delapan program berjalan tanpa saling menunggu.",
    },
    {
      nomor: "02",
      judul: "Teknologi harus diuji, bukan diasumsikan",
      isi: "Kebiasaan menguji fungsional, keamanan, dan kinerja mengubah cara saya menilai pekerjaan sendiri. Sistem yang terlihat jalan di layar belum tentu siap dipakai orang lain; bukti pengujian yang membuatnya layak dipercaya.",
    },
    {
      nomor: "03",
      judul: "Kendala lapangan tidak boleh menurunkan target",
      isi: "Sensor rusak, jaringan tidak stabil, dan waktu yang terbatas adalah kondisi nyata di sekolah. Yang saya latih adalah mencari penggantinya — ganti perangkat, pindah lokasi, sesuaikan materi — tanpa mengubah luaran yang sudah dijanjikan.",
    },
    {
      nomor: "04",
      judul: "Menulis modul mengajarkan kejelasan berpikir",
      isi: "Menyusun 32 jam pelajaran memaksa saya membedakan antara paham dan bisa menjelaskan. Analogi sehari-hari, kode pendek, dan dua jalur praktikum lahir dari kebutuhan siswa, bukan dari selera saya.",
    },
    {
      nomor: "05",
      judul: "Yang harus terus saya tingkatkan",
      isi: "Saya masih perlu memperkuat cara menyampaikan gagasan teknis secara lisan di depan forum, mempercepat pengambilan keputusan saat tim menemui jalan buntu, dan memastikan dokumentasi proyek tetap terbaca oleh orang yang tidak terlibat langsung.",
    },
  ],

  // ── Rencana pengembangan (Poin 7 tugas) ──────────────────────────────
  rencana: [
    {
      nomor: "01",
      judul: "Memperdalam rekayasa sistem",
      isi: "Melanjutkan pengembangan proyek IoT dan web berbasis data, termasuk penanganan data waktu nyata dan keamanan aplikasi, agar kemampuan teknis saya tidak berhenti pada satu proyek.",
      target: "Target: satu proyek sistem teruji per semester.",
    },
    {
      nomor: "02",
      judul: "Mengembangkan penelitian pendidikan",
      isi: "Menyusun instrumen evaluasi dan mengukur dampak media pembelajaran terhadap pemahaman siswa, bukan hanya menilai kelayakan produknya.",
      target: "Target: satu artikel ilmiah dipublikasikan.",
    },
    {
      nomor: "03",
      judul: "Melatih komunikasi ilmiah",
      isi: "Berlatih mempresentasikan hasil karya di forum dosen, guru, dan siswa, serta menuliskan proses teknis dengan bahasa yang dapat dipahami audiens non-teknis.",
      target: "Target: tampil di minimal dua forum ilmiah per tahun.",
    },
    {
      nomor: "04",
      judul: "Menjaga rekam jejak digital",
      isi: "Memperbarui portfolio ini setiap semester dan menghubungkannya dengan profil profesional, sehingga setiap karya terdokumentasi dan dapat ditelusuri.",
      target: "Target: portfolio diperbarui tiap semester, terhubung LinkedIn.",
    },
  ],

  // ── Refleksi akhir (pertanyaan penutup tugas) ─────────────────────────
  refleksiAkhir: {
    pertanyaan:
      "Setelah menjalani MBKM, apakah personal brand yang saya inginkan sudah sesuai dengan diri saya yang sebenarnya?",
    jawaban:
      "Sebagian besar sudah. Saya memang menikmati membangun sistem dan menyusun bahan ajar, dan MBKM membuktikan bahwa saya mampu memimpin tim kecil untuk menyelesaikannya. Yang belum sepenuhnya sesuai adalah gambaran saya tentang seorang guru: saya mengira cukup menguasai teknologi, ternyata yang lebih menentukan adalah kemampuan menjelaskan, mendengarkan, dan mengelola kelas. Karena itu brand saya kini berbunyi “membangun infrastruktur pembelajaran digital” — bukan karena teknologinya, tetapi karena tujuannya: membuat siswa lebih mampu berpikir.",
  },

  /**
   * Alias `projects` agar kompatibel dengan komponen ProjectsSection bawaan
   * template (membaca DATA.projects). Isinya menunjuk ke data `karya`.
   */
  get projects() {
    return DATA.karya;
  },

  /**
   * Format kegiatan dalam bentuk mentah untuk komponen timeline bawaan.
   * Dipakai bilamana ingin menampilkan versi ringkas (judul + tanggal + gambar).
   */
  hackathonsRaw: [] as {
    title: string;
    dates: string;
    location: string;
    description: string;
    image: string;
    links: { icon: React.ReactNode; type: string; href: string }[];
  }[],

  // ── Data program (dipakai pada bagian footer/hero) ────────────────────
  program: {
    nama: "Hibah Pembelajaran Berdampak (Jarpak)",
    id: "2652",
    judul:
      "Penguatan Kompetensi Machine Learning Berbasis Mikrokontroler dan IoT untuk Mendukung SDG 4 dan SDG 9",
    mitra: "SMA Unggulan RUSHD Sragen",
    skema: "Asistensi Mengajar · 5 bulan",
    pembimbing: "Anif Jamaluddin, S.Si., M.Si., Ph.D.",
    sdgs: ["SDG 4 · Pendidikan Berkualitas", "SDG 9 · Inovasi & Infrastruktur"],
    rekognisi: "12 SKS",
  },
};

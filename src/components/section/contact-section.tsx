import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

/**
 * Bagian kontak.
 *
 * Daftar tautan dibangun otomatis dari `DATA.contact.social`, sehingga
 * menambah atau menghapus akun cukup dilakukan di file data — tidak perlu
 * menyentuh komponen ini.
 */
export default function ContactSection() {
  // Hanya akun yang benar-benar punya URL valid yang ditampilkan.
  const tautan = Object.entries(DATA.contact.social).filter(
    ([, social]) => Boolean(social.url) && social.url !== "#"
  );

  return (
    <div className="border rounded-xl p-8 sm:p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Kontak</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tighter">
          Mari Berdiskusi
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance text-sm sm:text-base">
          Terbuka untuk diskusi mengenai pembelajaran fisika berbasis teknologi,
          pengembangan media pembelajaran, maupun kolaborasi proyek IoT dan
          machine learning di sekolah.
        </p>

        {/* Dua aksi utama */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Kirim Email
          </Link>
          <Link
            href={`https://wa.me/${DATA.contact.tel.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted transition-colors"
          >
            WhatsApp
          </Link>
        </div>

        {/* Email & tautan lain */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 text-xs text-muted-foreground">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="hover:text-foreground transition-colors underline-offset-4 hover:underline"
          >
            {DATA.contact.email}
          </a>
          {tautan.map(([nama, social]) => (
            <a
              key={nama}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline-offset-4 hover:underline"
            >
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

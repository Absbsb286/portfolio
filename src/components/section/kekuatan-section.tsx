import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";

const DELAY = 0.04;

/** Placeholder gambar: menampilkan keterangan yang jelas bila foto belum ada. */
function GambarPlaceholder({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full h-full min-h-44 overflow-hidden bg-muted border-b md:border-b-0 md:border-r border-border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

export default function KekuatanSection() {
  return (
    <section id="kekuatan" className="scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                Kekuatan Utama
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              Lima Kekuatan dan Buktinya
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center max-w-2xl">
              Setiap kekuatan di bawah ini disertai pekerjaan yang sudah
              dikerjakan selama kegiatan MBKM.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {DATA.kekuatan.map((item, i) => (
            <BlurFade key={item.nomor} delay={DELAY * 3 + i * 0.05}>
              <article className="border border-border rounded-xl overflow-hidden bg-card hover:ring-2 hover:ring-muted transition-all duration-200">
                <div className="grid md:grid-cols-[minmax(0,18rem)_1fr]">
                  <GambarPlaceholder src={item.gambar} alt={`Dokumentasi ${item.judul}`} />
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {item.nomor}
                        </span>
                        <h3 className="font-semibold text-lg leading-tight">
                          {item.judul}
                        </h3>
                      </div>
                      <Badge variant="outline" className="text-[11px] shrink-0">
                        {item.tag}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {item.ringkas}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.isi}
                    </p>
                    <p className="text-xs text-muted-foreground border-l-2 border-border pl-3 mt-auto pt-1">
                      {item.bukti}
                    </p>
                  </div>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

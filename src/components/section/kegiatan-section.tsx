import { DATA, TEKS } from "@/data";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import TeksIntro from "@/components/teks-intro";

const DELAY = 0.04;

export default function KegiatanSection() {
  return (
    <section id="kegiatan" className="scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                {TEKS.kegiatan.label}
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              {TEKS.kegiatan.judul}
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center max-w-2xl">
              <TeksIntro teks={TEKS.kegiatan.intro} tebal={TEKS.kegiatan.tandaPj} />
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {DATA.kegiatan.map((item, i) => (
            <BlurFade key={item.nomor} delay={DELAY * 3 + i * 0.04}>
              <article className="h-full border border-border rounded-xl overflow-hidden bg-card flex flex-col hover:ring-2 hover:ring-muted transition-all duration-200">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.gambar}
                    alt={`Dokumentasi: ${item.judul}`}
                    className="w-full aspect-[16/10] object-cover bg-muted"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 font-mono text-[11px] bg-black/70 text-white px-2 py-0.5 rounded">
                    {item.nomor}
                  </span>
                  {item.saya && (
                    <span className="absolute top-2 right-2">
                      <Badge className="text-[10px] bg-primary text-primary-foreground">
                        {TEKS.kegiatan.tandaPj}
                      </Badge>
                    </span>
                  )}
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <h3 className="font-semibold text-sm leading-snug">
                    {item.judul}
                  </h3>
                  <p className="text-xs text-muted-foreground">{item.tanggal}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {item.deskripsi}
                  </p>
                  <p className="text-[11px] text-muted-foreground border-t border-border pt-2 mt-1">
                    {`${TEKS.kegiatan.labelPj}: ${item.pj}`}
                  </p>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";

const DELAY = 0.04;

/** Satu baris tahapan pada kartu bukti. */
function Tahap({
  label,
  isi,
  warna,
}: {
  label: string;
  isi: string;
  warna: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex-none w-20">
        <span className={`text-[11px] font-semibold uppercase tracking-wide ${warna}`}>
          {label}
        </span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">{isi}</p>
    </div>
  );
}

export default function BuktiSection() {
  return (
    <section id="bukti" className="scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">
                Bukti Personal Branding
              </span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              Bukti Nyata dari Lapangan
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center max-w-2xl">
              Lima bukti berikut disusun dengan urutan{" "}
              <strong className="text-foreground">situasi → tindakan → dampak</strong>
              , sebagaimana disyaratkan pada ketentuan tugas personal branding.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {DATA.bukti.map((item, i) => (
            <BlurFade key={item.judul} delay={DELAY * 3 + i * 0.05}>
              <article className="h-full border border-border rounded-xl bg-card p-6 flex flex-col gap-4 hover:ring-2 hover:ring-muted transition-all duration-200">
                <div className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Badge variant="secondary" className="text-[11px] shrink-0">
                      {item.brand}
                    </Badge>
                  </div>
                  <h3 className="font-semibold leading-snug">{item.judul}</h3>
                </div>

                <div className="flex flex-col gap-3 border-t border-border pt-4">
                  <Tahap label="Situasi" isi={item.situasi} warna="text-muted-foreground" />
                  <Tahap label="Tindakan" isi={item.tindakan} warna="text-foreground" />
                  <Tahap label="Dampak" isi={item.dampak} warna="text-muted-foreground" />
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

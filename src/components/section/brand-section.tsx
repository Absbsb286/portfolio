import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";

const DELAY = 0.04;

export default function BrandSection() {
  return (
    <section id="brand" className="scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade delay={DELAY * 2}>
          <h2 className="text-xl font-bold">Personal Brand Statement</h2>
        </BlurFade>

        <BlurFade delay={DELAY * 3}>
          <div className="border border-border rounded-xl bg-card p-6 sm:p-8 flex flex-col gap-5">
            {/* Kutipan utama */}
            <blockquote className="text-lg sm:text-xl font-medium leading-snug tracking-tight">
              “{DATA.brand.statement}”
            </blockquote>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {DATA.brand.paragraf}
            </p>

            <p className="text-sm leading-relaxed border-l-2 border-primary pl-4">
              {DATA.brand.pembeda}
            </p>

            {/* Nilai yang ingin ditunjukkan */}
            <div className="flex flex-col gap-3 border-t border-border pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Nilai yang ingin saya tunjukkan
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {DATA.brand.nilai.map((n) => (
                  <div key={n.judul} className="flex flex-col gap-1">
                    <span className="text-sm font-medium">{n.judul}</span>
                    <span className="text-xs text-muted-foreground leading-relaxed">
                      {n.isi}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Kompetensi yang ditonjolkan */}
            <div className="flex flex-col gap-2 border-t border-border pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Kompetensi yang ditonjolkan
              </p>
              <div className="flex flex-wrap gap-1.5">
                {DATA.brand.kompetensi.map((k) => (
                  <Badge key={k} variant="outline" className="text-[11px]">
                    {k}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

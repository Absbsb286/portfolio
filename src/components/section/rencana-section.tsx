import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";

const DELAY = 0.04;

export default function RencanaSection() {
  return (
    <section id="rencana" className="scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Rencana</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              Rencana Pengembangan Brand
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center max-w-2xl">
              Langkah berikutnya agar citra diri sebagai calon guru yang
              membangun infrastruktur pembelajaran tetap tumbuh.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {DATA.rencana.map((item, i) => (
            <BlurFade key={item.nomor} delay={DELAY * 3 + i * 0.05}>
              <article className="h-full border border-border rounded-xl bg-card p-6 flex flex-col gap-2.5 hover:ring-2 hover:ring-muted transition-all duration-200">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {item.nomor}
                  </span>
                  <h3 className="font-semibold text-sm leading-snug">
                    {item.judul}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {item.isi}
                </p>
                <Badge variant="outline" className="w-fit text-[11px]">
                  {item.target}
                </Badge>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

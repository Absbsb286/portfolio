import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";

const DELAY = 0.04;

export default function RefleksiSection() {
  return (
    <section id="refleksi" className="scroll-mt-24">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Refleksi</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center">
              Refleksi Perkembangan Diri
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center max-w-2xl">
              Apa yang berubah selama lima bulan mendampingi siswa dan memimpin
              tim — termasuk hal yang masih perlu saya perbaiki.
            </p>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-border border border-border rounded-xl bg-card">
          {DATA.refleksi.map((item, i) => (
            <BlurFade key={item.nomor} delay={DELAY * 3 + i * 0.04}>
              <div className="p-6 flex gap-4">
                <span className="font-mono text-xs text-muted-foreground tabular-nums pt-1 flex-none">
                  {item.nomor}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-semibold text-sm leading-snug">
                    {item.judul}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.isi}
                  </p>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        {/* Refleksi akhir — pertanyaan penutup tugas */}
        <BlurFade delay={DELAY * 8}>
          <div className="border border-border rounded-xl bg-card p-6 sm:p-8 flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Refleksi Akhir
            </p>
            <p className="text-base sm:text-lg font-medium leading-snug">
              “{DATA.refleksiAkhir.pertanyaan}”
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {DATA.refleksiAkhir.jawaban}
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

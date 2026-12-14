import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA, TEKS } from "@/data";
import Link from "next/link";
import Markdown from "react-markdown";

import BrandSection from "@/components/section/brand-section";
import BuktiSection from "@/components/section/bukti-section";
import ContactSection from "@/components/section/contact-section";
import KegiatanSection from "@/components/section/kegiatan-section";
import KekuatanSection from "@/components/section/kekuatan-section";
import ProjectsSection from "@/components/section/projects-section";
import RefleksiSection from "@/components/section/refleksi-section";
import RencanaSection from "@/components/section/rencana-section";
import WorkSection from "@/components/section/work-section";

const DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      {/* ── 1. Hero / profil singkat ─────────────────────────────────── */}
      <section id="hero" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="gap-4 flex flex-col md:flex-row md:items-start justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <div className="flex flex-col gap-1.5">
                <BlurFadeText
                  delay={DELAY}
                  className="text-muted-foreground text-sm font-medium"
                  yOffset={8}
                  text={DATA.program.nama + " · ID " + DATA.program.id}
                />
                <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
                  <BlurFadeText delay={DELAY} yOffset={8} text={DATA.tagline} />
                </h1>
                <BlurFadeText
                  delay={DELAY}
                  className="text-lg font-medium text-muted-foreground"
                  yOffset={8}
                  text={DATA.name}
                />
              </div>
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg leading-relaxed"
                delay={DELAY}
                text={DATA.description}
              />
              <BlurFade delay={DELAY * 2}>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <Badge variant="secondary" className="text-[11px]">
                    {DATA.role}
                  </Badge>
                  <Badge variant="outline" className="text-[11px]">
                    {DATA.program.mitra}
                  </Badge>
                  <Badge variant="outline" className="text-[11px]">
                    {DATA.program.rekognisi}
                  </Badge>
                </div>
              </BlurFade>
              <BlurFade delay={DELAY * 3}>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Link
                    href={DATA.hero.tombol[0]?.tujuan || "#karya"}
                    className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    {DATA.hero.tombol[0]?.label || "Lihat Karya"}
                  </Link>
                  <Link
                    href={DATA.hero.tombol[1]?.tujuan || "#bukti"}
                    className="inline-flex h-9 items-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    {DATA.hero.tombol[1]?.label || "Bukti Personal Branding"}
                  </Link>
                </div>
              </BlurFade>
            </div>

            <BlurFade delay={DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-28 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>

          {/* Statistik ringkas */}
          <BlurFade delay={DELAY * 4}>
            <div className="grid grid-cols-3 gap-3 border-t border-border pt-5">
              {DATA.hero.statistik.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-2xl font-semibold tabular-nums tracking-tight">
                    {s.angka}
                  </span>
                  <span className="text-xs text-muted-foreground leading-tight">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── 2. Tentang ───────────────────────────────────────────────── */}
      <section id="tentang" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={DELAY * 2}>
            <h2 className="text-xl font-bold">{TEKS.tentang.judul}</h2>
          </BlurFade>
          <BlurFade delay={DELAY * 3}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert prose-sm sm:prose-base">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── 3. Personal brand statement ──────────────────────────────── */}
      <BrandSection />

      {/* ── 4. Kekuatan utama ────────────────────────────────────────── */}
      <KekuatanSection />

      {/* ── 5. Bukti S → T → D ───────────────────────────────────────── */}
      <BuktiSection />

      {/* ── 6. Karya & produk ────────────────────────────────────────── */}
      <section id="karya" className="scroll-mt-24">
        <BlurFade delay={DELAY * 2}>
          <ProjectsSection />
        </BlurFade>
      </section>

      {/* ── 7. Dokumentasi kegiatan MBKM ─────────────────────────────── */}
      <KegiatanSection />

      {/* ── 8. Peran & kontribusi ────────────────────────────────────── */}
      <section id="peran" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={DELAY * 2}>
            <h2 className="text-xl font-bold">{TEKS.peran.judul}</h2>
          </BlurFade>
          <BlurFade delay={DELAY * 3}>
            <WorkSection daftar={DATA.work} />
          </BlurFade>
        </div>
      </section>

      {/* ── 9. Keahlian ──────────────────────────────────────────────── */}
      <section id="keahlian" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={DELAY * 2}>
            <h2 className="text-xl font-bold">{TEKS.keahlian.judul}</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill.name} delay={DELAY * 3 + id * 0.03}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                  <span className="text-foreground text-sm font-medium">
                    {skill.name}
                  </span>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Refleksi ─────────────────────────────────────────────── */}
      <RefleksiSection />

      {/* ── 11. Rencana pengembangan ─────────────────────────────────── */}
      <RencanaSection />

      {/* ── 12. Pendidikan ───────────────────────────────────────────── */}
      <section id="pendidikan" className="scroll-mt-24">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={DELAY * 2}>
            <h2 className="text-xl font-bold">{TEKS.pendidikan.judul}</h2>
          </BlurFade>
          <div className="flex flex-col gap-6">
            {DATA.education.map((edu, index) => (
              <BlurFade key={edu.school} delay={DELAY * 3 + index * 0.05}>
                <Link
                  href={edu.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {edu.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={edu.logoUrl}
                        alt={edu.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-background"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none">{edu.school}</div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {edu.degree}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs tabular-nums text-muted-foreground text-right flex-none">
                    {edu.start} sampai {edu.end}
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── 13. Kontak ───────────────────────────────────────────────── */}
      <section id="kontak" className="scroll-mt-24">
        <BlurFade delay={DELAY * 4}>
          <ContactSection />
        </BlurFade>
      </section>

      {/* ── Footer: konteks program ──────────────────────────────────── */}
      <BlurFade delay={DELAY * 5}>
        <footer className="border-t border-border pt-6 flex flex-col gap-2">
          <p className="text-xs font-medium">{DATA.program.judul}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {DATA.program.nama} ID {DATA.program.id} · {DATA.program.skema} ·{" "}
            {DATA.program.mitra} · {TEKS.program?.labelPembimbing || "Dosen pembimbing"} {DATA.program.pembimbing}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {DATA.program.sdgs.map((sdg) => (
              <Badge key={sdg} variant="outline" className="text-[10px]">
                {sdg}
              </Badge>
            ))}
          </div>
        </footer>
      </BlurFade>
    </main>
  );
}

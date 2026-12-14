import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA, SITUS } from "@/data";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";

// Font di-host sendiri lewat paket `geist`, sehingga build tidak
// bergantung pada akses internet ke Google Fonts.
const geist = GeistSans;
const geistMono = GeistMono;

export const metadata: Metadata = {
  metadataBase: new URL(SITUS.url),
  title: {
    default: `${SITUS.nama} · ${SITUS.akhiranJudul}`,
    template: `%s | ${SITUS.nama}`,
  },
  description: SITUS.deskripsi,
  keywords: SITUS.kataKunci,
  authors: [{ name: SITUS.nama }],
  openGraph: {
    title: `${SITUS.nama} · ${DATA.tagline}`,
    description: SITUS.deskripsi,
    url: SITUS.url,
    siteName: SITUS.nama,
    locale: "id_ID",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          geist.variable,
          geistMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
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
            <div className="relative z-10 max-w-2xl mx-auto py-12 pb-28 sm:py-20 px-6">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

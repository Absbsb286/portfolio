import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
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
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} · Portfolio Personal Branding`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  keywords: [
    "portfolio",
    "personal branding",
    "calon guru fisika",
    "Pendidikan Fisika UNS",
    "Hibah Jarpak",
    "IoT",
    "machine learning",
  ],
  authors: [{ name: DATA.name }],
  openGraph: {
    title: `${DATA.name} · ${DATA.tagline}`,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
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

import type { NextConfig } from "next";

/**
 * Konfigurasi Next.js untuk website portfolio.
 *
 * Catatan: `cacheComponents` dan `partialPrefetching` sengaja tidak dipakai di
 * tahap ini karena seluruh halaman masih dirender statis dan komponen animasi
 * (framer-motion) belum diuji dengan Partial Prerendering.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Header keamanan dasar. Penting untuk pratinjau di Vercel.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

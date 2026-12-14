"use client";

import { motion, Variants } from "motion/react";
import { useEffect, useState } from "react";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

/**
 * Pembungkus animasi kemunculan (blur + geser halus).
 *
 * Prinsip aksesibilitas yang dipakai:
 * 1. Konten dirender dalam keadaan terlihat pada HTML awal, sehingga tetap
 *    terbaca oleh mesin pencari dan pembaca layar tanpa menunggu JavaScript.
 * 2. Animasi hanya dijalankan setelah komponen terpasang di peramban.
 * 3. Pengguna yang mengaktifkan "kurangi gerakan" tidak diberi animasi.
 */
const BlurFade = ({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  blur = "6px",
}: BlurFadeProps) => {
  const [bolehAnimasi, setBolehAnimasi] = useState(false);

  useEffect(() => {
    // Hormati preferensi sistem: kurangi gerakan.
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!media.matches) {
      // Tunda satu bingkai agar animasi tidak bertabrakan dengan hidrasi.
      const id = requestAnimationFrame(() => setBolehAnimasi(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const defaultVariants: Variants = {
    hidden: { y: -yOffset, filter: `blur(${blur})` },
    visible: { y: 0, filter: "blur(0px)" },
  };

  const combinedVariants = variant || defaultVariants;

  return (
    <motion.div
      initial={bolehAnimasi ? "hidden" : "visible"}
      animate="visible"
      variants={combinedVariants}
      transition={{
        delay: bolehAnimasi ? 0.04 + delay : 0,
        duration,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default BlurFade;

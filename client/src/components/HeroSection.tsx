/*
 * DESIGN: Industrial Elegance
 * Full-bleed hero with dark overlay on generated pergola image.
 * Bold Playfair Display headline, gold accent line, subtle parallax.
 */
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/hero-bg-jiWJwypoVyS3Fds9VHySyA.webp";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Nowoczesna pergola aluminiowa z oświetleniem LED"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.05_0.005_250/0.85)] via-[oklch(0.05_0.005_250/0.6)] to-[oklch(0.05_0.005_250/0.3)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.005_250)] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full container flex flex-col justify-end pb-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-3xl"
        >
          {/* Gold accent line */}
          <div className="gold-line-left mb-6" />

          <p className="text-gold text-sm lg:text-base font-semibold tracking-[0.25em] uppercase mb-4">
            Pergole &bull; Konstrukcje stalowe &bull; Aluminium
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-white mb-6">
            Pergole i konstrukcje
            <br />
            <span className="text-gold italic">które zachwycają</span>
            <br />
            na lata
          </h1>

          <p className="text-lg lg:text-xl text-[oklch(0.8_0.01_75)] leading-relaxed max-w-xl mb-10">
            Projektujemy i budujemy pergole aluminiowe, bioklimatyczne oraz
            konstrukcje stalowe na wymiar. Dopracowane w każdym detalu,
            dopasowane do Twojej przestrzeni i stylu życia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center px-8 py-4 bg-gold text-[oklch(0.08_0.005_250)] font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_8px_30px_oklch(0.75_0.12_75/0.3)]"
            >
              Zamów bezpłatną wycenę
            </a>
            <a
              href="#realizacje"
              className="inline-flex items-center justify-center px-8 py-4 border border-gold/30 text-gold font-semibold tracking-wider uppercase text-sm hover:border-gold hover:bg-gold/5 transition-all duration-300"
            >
              Zobacz realizacje
            </a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="text-gold/50" size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

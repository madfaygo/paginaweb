"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "@phosphor-icons/react";
import { ANIMATION_CONFIG } from "@/config/animations";

const easing = ANIMATION_CONFIG.scrollReveal.easing;

export default function Hero() {
  const scrollToDrops = () => {
    const el = document.getElementById("drops");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="grain-overlay relative min-h-[100dvh] flex flex-col items-center justify-center bg-[#0D0D0D] overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background grid lines — subtle depth */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Red accent glow — top right */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(255,45,32,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Red accent glow — bottom left */}
      <div
        className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(255,45,32,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Main content — z-index above grain and glows */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 md:px-8 max-w-5xl mx-auto">

        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.05,
            ease: easing,
          }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold tracking-widest text-white/60 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D20] animate-pulse shrink-0" />
            Winter Drop 2026
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-[clamp(2.8rem,8vw,6.5rem)] font-bold tracking-tighter leading-[0.92] text-white mb-6"
          initial={{ opacity: 0, y: ANIMATION_CONFIG.scrollReveal.yOffset }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: ANIMATION_CONFIG.hero.titleDuration,
            delay: ANIMATION_CONFIG.hero.titleDelay,
            ease: easing,
          }}
        >
          La nueva era<br />
          del streetwear.
          <br />
          <span
            className="inline-block"
            style={{
              background:
                "linear-gradient(135deg, #FF2D20 0%, #FF6B5E 50%, #FF2D20 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            +30 drops
          </span>{" "}
          <span className="text-white">exclusivos.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-[clamp(1rem,2.5vw,1.25rem)] text-white/55 font-normal max-w-xl leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: ANIMATION_CONFIG.hero.subtitleDelay,
            ease: easing,
          }}
        >
          Disenos unicos. Impresion DTF premium. Entrega en 48h.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: ANIMATION_CONFIG.hero.ctaDelay,
            ease: easing,
          }}
        >
          <motion.button
            onClick={scrollToDrops}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#FF2D20] text-white text-sm font-semibold hover:bg-[#E0261B] transition-colors duration-200 min-w-[150px]"
            whileTap={{ scale: ANIMATION_CONFIG.hover.buttonScale }}
            whileHover={{ scale: 1.02 }}
          >
            Ver drops
          </motion.button>

          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/15 text-white/80 text-sm font-semibold hover:border-white/30 hover:text-white transition-all duration-200 min-w-[150px]"
            whileTap={{ scale: ANIMATION_CONFIG.hover.buttonScale }}
            whileHover={{ scale: 1.02 }}
          >
            Seguirnos
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1, ease: easing }}
        >
          {[
            { value: "+30", label: "Drops exclusivos" },
            { value: "48h", label: "Entrega garantizada" },
            { value: "DTF", label: "Impresion premium" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-white tracking-tighter">
                {value}
              </span>
              <span className="text-xs text-white/40 font-medium tracking-wider uppercase">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToDrops}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors duration-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={20} weight="light" />
        </motion.div>
        <span className="text-[10px] tracking-widest uppercase font-medium">
          Scroll
        </span>
      </motion.button>
    </section>
  );
}

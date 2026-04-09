"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Bell, Lightning } from "@phosphor-icons/react";
import { ANIMATION_CONFIG } from "@/config/animations";

interface DropItem {
  id: string;
  icon: "bell" | "lightning";
  tag: string;
  title: string;
  description: string;
  releaseDate: string;
  imageSeed: string;
}

const UPCOMING_DROPS: DropItem[] = [
  {
    id: "cargo-v2",
    icon: "lightning",
    tag: "Muy pronto",
    title: "Cargo Series Vol. 2",
    description:
      "La segunda entrega de nuestra coleccion cargo. Nuevos colores, nuevos parches, mismo corte premium. Lista para el verano.",
    releaseDate: "Mayo 2026",
    imageSeed: "cargo-series",
  },
  {
    id: "collab-arte",
    icon: "bell",
    tag: "Colaboracion exclusiva",
    title: "Arte Urbano x MADFAYGO",
    description:
      "Una coleccion limitada en colaboracion con tres artistas del grafiti espanol. Solo 50 piezas numeradas por diseno.",
    releaseDate: "Junio 2026",
    imageSeed: "urban-art",
  },
];

function NotifyCard({
  drop,
  index,
}: {
  drop: DropItem;
  index: number;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  const IconComponent = drop.icon === "bell" ? Bell : Lightning;

  return (
    <motion.article
      className="relative rounded-2xl overflow-hidden bg-white shadow-sm flex flex-col"
      variants={{
        hidden: {
          opacity: 0,
          y: ANIMATION_CONFIG.scrollReveal.yOffset,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: ANIMATION_CONFIG.scrollReveal.duration,
            delay: index * ANIMATION_CONFIG.stagger.childDelay,
            ease: ANIMATION_CONFIG.scrollReveal.easing,
          },
        },
      }}
      whileHover={{
        scale: ANIMATION_CONFIG.hover.cardScale,
        boxShadow: ANIMATION_CONFIG.hover.cardShadow,
        transition: { duration: ANIMATION_CONFIG.hover.duration },
      }}
    >
      {/* Image */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#E8E8E6]">
        <img
          src={`https://picsum.photos/seed/${drop.imageSeed}/800/450`}
          alt={drop.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Tag */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF2D20] text-white text-[10px] font-bold tracking-widest uppercase">
            <span className="w-1 h-1 rounded-full bg-white animate-pulse shrink-0" />
            {drop.tag}
          </span>
        </div>

        {/* Release date */}
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-[10px] font-semibold tracking-wider">
            {drop.releaseDate}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        <div className="flex items-start gap-3 mb-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FF2D20]/10 shrink-0 mt-0.5">
            <IconComponent size={16} weight="bold" className="text-[#FF2D20]" />
          </div>
          <h3 className="text-base font-bold tracking-tighter text-[#0D0D0D] leading-snug">
            {drop.title}
          </h3>
        </div>

        <p className="text-sm text-[#6B6B6B] leading-relaxed mb-5 flex-1">
          {drop.description}
        </p>

        {/* Notify form */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-black/10 text-sm text-[#0D0D0D] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#FF2D20]/50 transition-colors duration-200 bg-[#F8F8F6]"
            />
            <motion.button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#0D0D0D] text-white text-sm font-semibold hover:bg-[#FF2D20] transition-colors duration-200 shrink-0"
              whileTap={{ scale: ANIMATION_CONFIG.hover.buttonScale }}
            >
              Avisar
            </motion.button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FF2D20]/8 border border-[#FF2D20]/15"
          >
            <Bell size={14} weight="fill" className="text-[#FF2D20] shrink-0" />
            <p className="text-sm font-medium text-[#FF2D20]">
              Te avisaremos cuando salga.
            </p>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}

export default function NotifySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id="proximos"
      ref={ref}
      className="py-20 md:py-28 bg-[#F0F0EE]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          className="mb-12 md:mb-16 max-w-2xl"
          initial={{ opacity: 0, y: ANIMATION_CONFIG.scrollReveal.yOffset }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: ANIMATION_CONFIG.scrollReveal.duration,
            delay: ANIMATION_CONFIG.stagger.containerDelay,
            ease: ANIMATION_CONFIG.scrollReveal.easing,
          }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#FF2D20] mb-3">
            En camino
          </p>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tighter leading-tight text-[#0D0D0D]">
            Proximamente
          </h2>
          <p className="mt-4 text-base text-[#6B6B6B] leading-relaxed">
            Suscribete para ser el primero en enterarte de cada nuevo drop antes
            que nadie.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0 } },
            hidden: {},
          }}
        >
          {UPCOMING_DROPS.map((drop, i) => (
            <NotifyCard key={drop.id} drop={drop} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

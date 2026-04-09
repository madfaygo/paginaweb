"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { ANIMATION_CONFIG } from "@/config/animations";

export interface CarouselItem {
  id: string;
  imageSeed: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  tag?: string;
}

interface HorizontalCarouselProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: CarouselItem[];
  dark?: boolean;
}

function CarouselCard({ item, index }: { item: CarouselItem; index: number }) {
  return (
    <motion.article
      className="group relative shrink-0 w-[280px] md:w-[320px] rounded-2xl overflow-hidden bg-white shadow-sm cursor-grab active:cursor-grabbing"
      variants={{
        hidden: {
          opacity: 0,
          x: 32,
        },
        visible: {
          opacity: 1,
          x: 0,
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
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#E8E8E6]">
        <img
          src={`https://picsum.photos/seed/${item.imageSeed}/600/800`}
          alt={item.imageAlt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          draggable={false}
        />
        {item.tag && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FF2D20] text-white text-[10px] font-bold tracking-widest uppercase">
              {item.tag}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold tracking-tighter text-base text-[#0D0D0D] mb-0.5">
          {item.title}
        </h3>
        {item.subtitle && (
          <p className="text-sm text-[#6B6B6B]">{item.subtitle}</p>
        )}
      </div>
    </motion.article>
  );
}

export default function HorizontalCarousel({
  id,
  eyebrow,
  title,
  subtitle,
  items,
  dark = false,
}: HorizontalCarouselProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px 0px" });

  const scroll = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const amount = 340;
    track.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`py-20 md:py-28 overflow-hidden ${
        dark ? "bg-[#0D0D0D]" : "bg-[#F0F0EE]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header row */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
          initial={{ opacity: 0, y: ANIMATION_CONFIG.scrollReveal.yOffset }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: ANIMATION_CONFIG.scrollReveal.duration,
            delay: ANIMATION_CONFIG.stagger.containerDelay,
            ease: ANIMATION_CONFIG.scrollReveal.easing,
          }}
        >
          <div className="max-w-lg">
            {eyebrow && (
              <p className="text-xs font-semibold tracking-widest uppercase text-[#FF2D20] mb-3">
                {eyebrow}
              </p>
            )}
            <h2
              className={`text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tighter leading-tight ${
                dark ? "text-white" : "text-[#0D0D0D]"
              }`}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  dark ? "text-white/50" : "text-[#6B6B6B]"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          {/* Arrow controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => scroll("left")}
              aria-label="Anterior"
              className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${
                dark
                  ? "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  : "border-black/10 text-[#6B6B6B] hover:border-black/25 hover:text-[#0D0D0D]"
              }`}
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Siguiente"
              className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${
                dark
                  ? "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  : "border-black/10 text-[#6B6B6B] hover:border-black/25 hover:text-[#0D0D0D]"
              }`}
            >
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Draggable scroll track — full bleed */}
      <motion.div
        ref={trackRef}
        className="flex gap-4 pl-5 md:pl-8 pr-5 md:pr-8 overflow-x-auto hide-scrollbar pb-2"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          visible: { transition: { staggerChildren: 0 } },
          hidden: {},
        }}
        drag="x"
        dragConstraints={{ right: 0, left: -((items.length - 1) * 340) }}
        dragElastic={0.05}
        dragMomentum={true}
        style={{ cursor: "grab" }}
        whileDrag={{ cursor: "grabbing" }}
        onDragStart={() => {
          if (trackRef.current) {
            trackRef.current.style.pointerEvents = "none";
          }
        }}
        onDragEnd={() => {
          if (trackRef.current) {
            trackRef.current.style.pointerEvents = "";
          }
        }}
      >
        {items.map((item, i) => (
          <CarouselCard key={item.id} item={item} index={i} />
        ))}

        {/* Trailing spacer */}
        <div className="shrink-0 w-1" />
      </motion.div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { ANIMATION_CONFIG } from "@/config/animations";

export interface FeatureCard {
  id: string;
  imageSeed: string;
  imageAlt: string;
  tag?: string;
  title: string;
  description: string;
  buttonLabel?: string;
  buttonHref?: string;
  wide?: boolean; // spans 2 columns in some layouts
}

interface FeatureSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cards: FeatureCard[];
  columns?: 2 | 3;
  dark?: boolean;
}

function FeatureCardItem({
  card,
  index,
  dark,
}: {
  card: FeatureCard;
  index: number;
  dark: boolean;
}) {
  return (
    <motion.article
      className={`
        group relative flex flex-col rounded-2xl overflow-hidden shadow-sm
        transition-shadow duration-300
        ${dark ? "bg-[#1A1A1A] text-white" : "bg-white text-[#0D0D0D]"}
        ${card.wide ? "md:col-span-2" : ""}
      `}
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
        transition: { duration: ANIMATION_CONFIG.hover.duration, ease: "easeOut" },
      }}
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E8E8E6]">
        <img
          src={`https://picsum.photos/seed/${card.imageSeed}/800/600`}
          alt={card.imageAlt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {card.tag && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FF2D20] text-white text-[10px] font-bold tracking-widest uppercase">
              {card.tag}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        <h3
          className={`text-lg font-bold tracking-tighter mb-2 ${
            dark ? "text-white" : "text-[#0D0D0D]"
          }`}
        >
          {card.title}
        </h3>
        <p
          className={`text-sm leading-relaxed flex-1 ${
            dark ? "text-white/55" : "text-[#6B6B6B]"
          }`}
        >
          {card.description}
        </p>

        {card.buttonLabel && (
          <div className="mt-5">
            <motion.a
              href={card.buttonHref ?? "#"}
              className={`
                inline-flex items-center gap-1.5 text-sm font-semibold
                transition-colors duration-200 group/btn
                ${dark ? "text-white/70 hover:text-white" : "text-[#0D0D0D] hover:text-[#FF2D20]"}
              `}
              whileTap={{ scale: ANIMATION_CONFIG.hover.buttonScale }}
            >
              {card.buttonLabel}
              <ArrowRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
              />
            </motion.a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function FeatureSection({
  id,
  eyebrow,
  title,
  subtitle,
  cards,
  columns = 3,
  dark = false,
}: FeatureSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`py-20 md:py-28 ${dark ? "bg-[#0D0D0D]" : "bg-[#F8F8F6]"}`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section header */}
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
          {eyebrow && (
            <p
              className={`text-xs font-semibold tracking-widest uppercase mb-3 ${
                dark ? "text-[#FF2D20]" : "text-[#FF2D20]"
              }`}
            >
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
              className={`mt-4 text-base leading-relaxed ${
                dark ? "text-white/50" : "text-[#6B6B6B]"
              }`}
            >
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className={`grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 ${
            columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
          }`}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0 } },
            hidden: {},
          }}
        >
          {cards.map((card, i) => (
            <FeatureCardItem
              key={card.id}
              card={card}
              index={i}
              dark={dark}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

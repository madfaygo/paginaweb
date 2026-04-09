"use client";

import { useRef } from "react";
import { ANIMATION_CONFIG } from "@/config/animations";

const MARQUEE_TEXT =
  "MADFAYGO \u2022 STREETWEAR \u2022 DTF PRINTING \u2022 DROPS EXCLUSIVOS \u2022 ";

interface MarqueeStripProps {
  dark?: boolean;
  text?: string;
  reverse?: boolean;
}

export default function MarqueeStrip({
  dark = false,
  text = MARQUEE_TEXT,
  reverse = false,
}: MarqueeStripProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Duplicate enough times to fill screen width seamlessly
  const repeated = Array(8).fill(text).join("");

  const duration = ANIMATION_CONFIG.marquee.duration;

  return (
    <div
      className={`relative overflow-hidden py-4 border-y ${
        dark
          ? "bg-[#0D0D0D] border-white/8 text-white/70"
          : "bg-[#F0F0EE] border-black/8 text-[#6B6B6B]"
      }`}
      aria-hidden="true"
    >
      {/* Fade edges */}
      <div
        className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{
          background: dark
            ? "linear-gradient(to right, #0D0D0D, transparent)"
            : "linear-gradient(to right, #F0F0EE, transparent)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{
          background: dark
            ? "linear-gradient(to left, #0D0D0D, transparent)"
            : "linear-gradient(to left, #F0F0EE, transparent)",
        }}
      />

      {/* Track — CSS animation for reliability */}
      <div
        ref={trackRef}
        className="marquee-track flex whitespace-nowrap will-change-transform"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          gap: `${ANIMATION_CONFIG.marquee.gap}px`,
        }}
      >
        {/* Two identical spans — first fills screen, second seamlessly loops */}
        <span className="flex shrink-0 items-center text-xs font-semibold tracking-widest uppercase select-none">
          {repeated}
        </span>
        <span className="flex shrink-0 items-center text-xs font-semibold tracking-widest uppercase select-none">
          {repeated}
        </span>
      </div>
    </div>
  );
}

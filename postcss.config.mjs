export const ANIMATION_CONFIG = {
  // Global scroll reveal
  scrollReveal: {
    duration: 0.6,
    delay: 0.1,
    yOffset: 40,
    easing: [0.16, 1, 0.3, 1] as const,
  },
  // Stagger for card grids
  stagger: {
    childDelay: 0.1,
    containerDelay: 0.2,
  },
  // Marquee speed
  marquee: {
    duration: 25, // seconds for one loop
    gap: 48,
  },
  // Hero entrance
  hero: {
    titleDuration: 0.9,
    titleDelay: 0.2,
    subtitleDelay: 0.5,
    ctaDelay: 0.8,
  },
  // Hover effects
  hover: {
    cardScale: 1.02,
    cardShadow: "0 20px 40px rgba(0,0,0,0.12)",
    buttonScale: 0.97,
    duration: 0.2,
  },
  // Nav scroll behavior
  nav: {
    scrollThreshold: 60,
    glassBg: "rgba(248,248,246,0.85)",
    borderColor: "rgba(0,0,0,0.08)",
  },
} as const;

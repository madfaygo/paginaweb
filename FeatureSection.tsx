@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  /* Brand color tokens */
  --color-brand-bg: #F8F8F6;
  --color-brand-red: #FF2D20;
  --color-brand-dark: #0D0D0D;
  --color-brand-mid: #6B6B6B;
  --color-brand-red-hover: #E0261B;

  /* Tailwind system colors mapped to brand */
  --color-background: #F8F8F6;
  --color-foreground: #0D0D0D;
  --color-card: #FFFFFF;
  --color-card-foreground: #0D0D0D;
  --color-popover: #FFFFFF;
  --color-popover-foreground: #0D0D0D;
  --color-primary: #FF2D20;
  --color-primary-foreground: #FFFFFF;
  --color-secondary: #F0F0EE;
  --color-secondary-foreground: #0D0D0D;
  --color-muted: #F0F0EE;
  --color-muted-foreground: #6B6B6B;
  --color-accent: #FF2D20;
  --color-accent-foreground: #FFFFFF;
  --color-destructive: #FF2D20;
  --color-border: rgba(0, 0, 0, 0.08);
  --color-input: rgba(0, 0, 0, 0.08);
  --color-ring: #FF2D20;

  /* Sidebar tokens */
  --color-sidebar: #F0F0EE;
  --color-sidebar-foreground: #0D0D0D;
  --color-sidebar-primary: #FF2D20;
  --color-sidebar-primary-foreground: #FFFFFF;
  --color-sidebar-accent: #E8E8E6;
  --color-sidebar-accent-foreground: #0D0D0D;
  --color-sidebar-border: rgba(0, 0, 0, 0.08);
  --color-sidebar-ring: #FF2D20;

  /* Typography */
  --font-sans: "Geist", "Geist Fallback", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Geist Mono Fallback", ui-monospace, monospace;
  --font-heading: var(--font-sans);

  /* Radius scale */
  --radius: 0.75rem;
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  html {
    font-family: var(--font-sans);
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    background-color: #F8F8F6;
    color: #0D0D0D;
    overflow-x: hidden;
  }
}

/* Grain texture overlay */
.grain-overlay {
  position: relative;
}

.grain-overlay::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  background-size: 180px 180px;
  opacity: 0.05;
  pointer-events: none;
  z-index: 1;
}

/* Horizontal carousel no-scrollbar */
.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Smooth scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.25);
}

/* Selection color */
::selection {
  background-color: #FF2D20;
  color: #FFFFFF;
}

/* Marquee animation */
@keyframes marquee-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.marquee-track {
  animation: marquee-scroll linear infinite;
}

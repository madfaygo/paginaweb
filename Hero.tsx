import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import FeatureSection, { type FeatureCard } from "@/components/FeatureSection";
import HorizontalCarousel, { type CarouselItem } from "@/components/HorizontalCarousel";
import NotifySection from "@/components/NotifySection";
import Footer from "@/components/Footer";

// ─── Section 1: Drops Exclusivos ────────────────────────────────────────────
const DROPS_CARDS: FeatureCard[] = [
  {
    id: "sudaderas",
    imageSeed: "streetwear-hoodie",
    imageAlt: "Sudaderas MADFAYGO",
    tag: "Nuevo",
    title: "Sudaderas",
    description:
      "Sudaderas de calidad premium con estampado DTF de alta resolucion. Corte urbano, materiales pesados. Cada pieza tiene detalle.",
    buttonLabel: "Ver coleccion",
    buttonHref: "#",
  },
  {
    id: "camisetas-dtf",
    imageSeed: "dtf-print-shirt",
    imageAlt: "Camisetas DTF MADFAYGO",
    tag: "Best seller",
    title: "Camisetas DTF",
    description:
      "Impresion directa al tejido en 100% algodon pesado. Colores que no destiñen. Disenos creados por artistas urbanos exclusivos.",
    buttonLabel: "Ver coleccion",
    buttonHref: "#",
  },
  {
    id: "cargo-pants",
    imageSeed: "cargo-pants-urban",
    imageAlt: "Pantalones Cargo MADFAYGO",
    tag: "Drop limitado",
    title: "Pantalones Cargo",
    description:
      "Pantalones cargo con bolsillos utiles de verdad. Tejido ripstop tratado. Disponibles en 4 colorways para esta temporada.",
    buttonLabel: "Ver coleccion",
    buttonHref: "#",
  },
];

// ─── Section 2: Impresion DTF Premium ───────────────────────────────────────
const PRINTING_CARDS: FeatureCard[] = [
  {
    id: "dtf-quality",
    imageSeed: "dtf-quality-print",
    imageAlt: "Calidad impresion DTF",
    title: "Calidad sin compromiso",
    description:
      "Nuestras impresoras DTF de ultima generacion producen imagenes con resolucion de 1200 DPI. El color dura tanto como la prenda, garantizado.",
    buttonLabel: "Saber mas",
    buttonHref: "#",
    wide: false,
  },
  {
    id: "custom-orders",
    imageSeed: "custom-print-order",
    imageAlt: "Pedidos personalizados DTF",
    title: "Pedidos personalizados",
    description:
      "Trae tu diseno, nosotros lo imprimimos. Minimo de 1 unidad. Turnaround de 48h para pedidos bajo demanda. Precio justo, calidad maxima.",
    buttonLabel: "Pedir presupuesto",
    buttonHref: "#",
    wide: false,
  },
];

// ─── Section 3: Colaboraciones ───────────────────────────────────────────────
const COLLAB_CARDS: FeatureCard[] = [
  {
    id: "collab-furia",
    imageSeed: "graffiti-artist-furia",
    imageAlt: "Colaboracion con Furia Art",
    tag: "Sold out",
    title: "Furia Art",
    description:
      "Artista de grafiti barcelones con 15 anos en las calles. Su coleccion con MADFAYGO se agoto en 6 horas. Segunda entrega confirmada.",
    buttonLabel: "Ver coleccion",
    buttonHref: "#",
  },
  {
    id: "collab-neon-crew",
    imageSeed: "neon-crew-collab",
    imageAlt: "Colaboracion con Neon Crew",
    tag: "Activa",
    title: "Neon Crew",
    description:
      "Colectivo de diseñadores de Madrid especializado en estetica Y2K y nueva era digital. 3 piezas limitadas disponibles ahora.",
    buttonLabel: "Ver coleccion",
    buttonHref: "#",
  },
  {
    id: "collab-volcan",
    imageSeed: "volcan-studio-collab",
    imageAlt: "Colaboracion con Volcan Studio",
    tag: "Muy pronto",
    title: "Volcan Studio",
    description:
      "Estudio creativo de Sevilla. Mezcla de cultura flamenca y streetwear contemporaneo. Una coleccion historica en preparacion.",
    buttonLabel: "Notificarme",
    buttonHref: "#",
  },
];

// ─── Lookbook carousel ───────────────────────────────────────────────────────
const LOOKBOOK_ITEMS: CarouselItem[] = [
  {
    id: "look-1",
    imageSeed: "lookbook-urban-1",
    imageAlt: "Look 01 — Cargo oscuro",
    title: "Look 01",
    subtitle: "Cargo + Sudadera Oversized",
    tag: "FW26",
  },
  {
    id: "look-2",
    imageSeed: "lookbook-street-2",
    imageAlt: "Look 02 — Total white",
    title: "Look 02",
    subtitle: "Camiseta DTF + Chino Negro",
    tag: "FW26",
  },
  {
    id: "look-3",
    imageSeed: "lookbook-editorial-3",
    imageAlt: "Look 03 — Editorial rojo",
    title: "Look 03",
    subtitle: "Hoodie Print + Cargo Kaki",
    tag: "Exclusivo",
  },
  {
    id: "look-4",
    imageSeed: "lookbook-minimal-4",
    imageAlt: "Look 04 — Minimal",
    title: "Look 04",
    subtitle: "Set Completo Collab Furia",
    tag: "Sold out",
  },
  {
    id: "look-5",
    imageSeed: "lookbook-bold-5",
    imageAlt: "Look 05 — Bold statement",
    title: "Look 05",
    subtitle: "Camiseta Neon Crew + Cargo",
    tag: "FW26",
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* Hero */}
        <Hero />

        {/* Marquee 1 */}
        <MarqueeStrip dark={true} />

        {/* Section 1 — Drops */}
        <FeatureSection
          id="drops"
          eyebrow="Winter 2026"
          title="Drops Exclusivos"
          subtitle="Cada pieza es limitada. Cuando se acaba, se acaba. Sin restocks, sin excepciones."
          cards={DROPS_CARDS}
          columns={3}
        />

        {/* Marquee 2 */}
        <MarqueeStrip reverse />

        {/* Section 2 — DTF Printing */}
        <FeatureSection
          id="printing"
          eyebrow="Tecnologia"
          title="Impresion DTF Premium"
          subtitle="Direct-to-Film. La unica tecnica que preserva el color, el detalle y la durabilidad en cada lavado."
          cards={PRINTING_CARDS}
          columns={2}
          dark={true}
        />

        {/* Section 3 — Colaboraciones */}
        <FeatureSection
          id="colaboraciones"
          eyebrow="Colaboraciones"
          title="Trabajamos con los mejores"
          subtitle="Cada colaboracion es una historia. Cada historia es una pieza de ropa que vale la pena tener."
          cards={COLLAB_CARDS}
          columns={3}
        />

        {/* Marquee 3 */}
        <MarqueeStrip dark={false} />

        {/* Section 4 — Lookbook carousel */}
        <HorizontalCarousel
          id="lookbook"
          eyebrow="Lookbook FW26"
          title="Como se lleva MADFAYGO"
          subtitle="Fotografia de moda callejera. Sin estudio, sin filtros. Solo la ropa y la ciudad."
          items={LOOKBOOK_ITEMS}
        />

        {/* Section 5 — Notify / Proximamente */}
        <NotifySection />
      </main>

      <Footer />
    </>
  );
}

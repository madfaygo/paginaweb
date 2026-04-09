"use client";

import { motion } from "framer-motion";
import { InstagramLogo, TiktokLogo, TwitterLogo, Envelope } from "@phosphor-icons/react";
import { ANIMATION_CONFIG } from "@/config/animations";

const FOOTER_LINKS = {
  Tienda: ["Drops", "Colecciones", "Camisetas DTF", "Sudaderas", "Pantalones Cargo"],
  Marca: ["Sobre nosotros", "Colaboraciones", "Lookbook", "Blog"],
  Soporte: ["FAQ", "Envios y devoluciones", "Contacto", "Tallas"],
};

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    Icon: InstagramLogo,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    Icon: TiktokLogo,
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    Icon: TwitterLogo,
  },
  {
    label: "Email",
    href: "mailto:hola@madfaygo.com",
    Icon: Envelope,
  },
];

export default function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-[#0D0D0D] text-white pt-16 md:pt-20 pb-8"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <p className="text-2xl font-bold tracking-tighter mb-4">MADFAYGO</p>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs mb-6">
              Streetwear de autor y custom DTF printing. Cada pieza es unica.
              Drops limitados cada temporada.
            </p>

            {/* Newsletter */}
            <p className="text-xs font-semibold tracking-wider uppercase text-white/35 mb-3">
              Notificaciones de drops
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 max-w-xs"
            >
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/10 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF2D20]/60 transition-colors duration-200"
              />
              <motion.button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#FF2D20] text-white text-sm font-semibold hover:bg-[#E0261B] transition-colors duration-200 shrink-0"
                whileTap={{ scale: ANIMATION_CONFIG.hover.buttonScale }}
              >
                OK
              </motion.button>
            </form>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs font-semibold tracking-widest uppercase text-white/35 mb-4">
                {category}
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25 order-2 sm:order-1">
            &copy; {new Date().getFullYear()} MADFAYGO. Todos los derechos reservados.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3 order-1 sm:order-2">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-white/40 hover:border-white/30 hover:text-white transition-all duration-200"
                whileTap={{ scale: ANIMATION_CONFIG.hover.buttonScale }}
                whileHover={{ scale: 1.1 }}
              >
                <Icon size={15} weight="bold" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

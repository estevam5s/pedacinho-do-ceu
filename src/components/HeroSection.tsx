import { motion } from "framer-motion"
import { ChevronDown, MapPin, Clock, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-beach.webp')" }}
      />
      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Decorative wave at bottom */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0,60 C360,0 720,80 1080,40 C1260,20 1380,60 1440,60 L1440,80 L0,80 Z"
            fill="oklch(0.94 0.04 80)"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pb-24 md:pb-32 pt-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          {/* Left content */}
          <div className="max-w-2xl">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#e8c56a] text-[#e8c56a]" />
                ))}
              </div>
              <span className="text-[oklch(0.88_0.06_75)] font-sans text-sm tracking-widest uppercase font-medium">
                Gastronomia Premium à Beira-Mar
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-serif text-white leading-[1.05] tracking-tight mb-6"
              style={{
                fontSize: "clamp(3rem, 8vw, 6.5rem)",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Um pedaço de{" "}
              <span className="gold-text italic">paraíso</span>
              <br />
              em cada prato
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-[oklch(0.82_0.03_80)] font-sans font-light leading-relaxed"
              style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)", maxWidth: "520px" }}
            >
              Frutos do mar frescos, pratos tradicionais brasileiros e uma vista
              deslumbrante para o Atlântico. Venha viver uma experiência gastronômica
              inesquecível.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <a
                href="#reservas"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-sans font-semibold tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 100%)",
                  color: "#1a1a1a",
                  boxShadow: "0 8px 32px rgba(200,151,58,0.4)",
                }}
              >
                Reservar Mesa
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-sans font-medium tracking-widest uppercase text-sm border-2 border-white/40 text-white backdrop-blur-sm transition-all duration-300 hover:border-white/70 hover:bg-white/10"
              >
                Ver Cardápio
              </a>
            </motion.div>
          </div>

          {/* Right info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col gap-4 min-w-[220px]"
          >
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/20">
              <MapPin className="w-5 h-5 text-[#e8c56a] shrink-0" />
              <div>
                <p className="text-white font-sans font-medium text-sm">Localização</p>
                <p className="text-white/60 font-sans text-xs">Praia de Ipanema, RJ</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/20">
              <Clock className="w-5 h-5 text-[#e8c56a] shrink-0" />
              <div>
                <p className="text-white font-sans font-medium text-sm">Funcionamento</p>
                <p className="text-white/60 font-sans text-xs">Seg – Dom: 11h – 23h</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}

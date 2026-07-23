import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Utensils } from "lucide-react"

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Menu", href: "#menu" },
  { label: "Nossa História", href: "#historia" },
  { label: "Galeria", href: "#galeria" },
  { label: "Reservas", href: "#reservas" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[oklch(0.18_0.04_220/0.95)] backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[oklch(0.7_0.12_75)] flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-[oklch(0.88_0.07_75)] font-serif font-bold text-lg tracking-wide"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Pedacinho
              </span>
              <span className="text-[oklch(0.75_0.05_80)] font-sans text-xs tracking-[0.2em] uppercase">
                do Céu
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[oklch(0.88_0.04_80)] font-sans font-medium text-sm tracking-wider uppercase transition-colors hover:text-[oklch(0.88_0.08_75)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#reservas"
            className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-sans font-semibold tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 100%)",
              color: "#1a1a1a",
            }}
          >
            Reservar Mesa
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-[100] bg-[oklch(0.12_0.04_220)] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20">
              <span
                className="text-[oklch(0.88_0.07_75)] font-serif font-bold text-xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Pedacinho do Céu
              </span>
              <button onClick={() => setMobileOpen(false)} className="text-white p-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 px-8 mt-12">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-[oklch(0.88_0.04_80)] font-serif text-3xl font-normal tracking-wide border-b border-white/10 pb-4"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#reservas"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.08 }}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center px-8 py-3 rounded-full font-sans font-semibold tracking-widest uppercase text-sm"
                style={{
                  background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 100%)",
                  color: "#1a1a1a",
                }}
              >
                Reservar Mesa
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const images = [
  { src: "/hero-beach.webp", alt: "Vista da praia", span: "col-span-2 row-span-2" },
  { src: "/dish-moqueca.webp", alt: "Moqueca capixaba", span: "col-span-1" },
  { src: "/cocktail.webp", alt: "Caipirinha", span: "col-span-1" },
  { src: "/dish-shrimp.webp", alt: "Camarão grelhado", span: "col-span-1" },
  { src: "/dish-fish.webp", alt: "Peixe fresco", span: "col-span-1" },
  { src: "/seafood-platter.webp", alt: "Frutos do mar", span: "col-span-2" },
]

export function GallerySection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="galeria" className="sand-texture py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10" ref={ref}>
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[oklch(0.55_0.12_75)] mb-4"
          >
            Galeria
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif font-bold text-foreground leading-tight"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Um lugar para{" "}
            <span className="italic gold-text">lembrar</span>
          </motion.h2>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                i === 0 ? "col-span-2 row-span-2" : i === 5 ? "col-span-2" : "col-span-1"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                <span className="font-sans text-white text-sm font-medium">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

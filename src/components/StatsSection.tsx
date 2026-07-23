import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
  { value: "15+", label: "Anos de história" },
  { value: "120+", label: "Pratos no cardápio" },
  { value: "98%", label: "Clientes satisfeitos" },
  { value: "3×", label: "Premiado em gastronomia" },
]

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="sand-texture py-16 md:py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-col items-center text-center"
            >
              <span
                className="font-serif font-bold gold-text leading-none mb-2"
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                {stat.value}
              </span>
              <span className="font-sans text-muted-foreground text-sm md:text-base tracking-wide uppercase font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Mariana Souza",
    role: "Frequentadora habitual",
    rating: 5,
    text: "A moqueca é simplesmente divina! Venho aqui toda vez que posso. O ambiente, a vista pro mar e o atendimento fazem cada visita ser especial.",
    avatar: "MS",
  },
  {
    name: "Carlos Ferreira",
    role: "Chef convidado",
    rating: 5,
    text: "Raramente vejo um restaurante de praia com esse nível de cuidado com os ingredientes. Os frutos do mar chegam fresquíssimos e o preparo é impecável.",
    avatar: "CF",
  },
  {
    name: "Ana Lima",
    role: "Blogueira de gastronomia",
    rating: 5,
    text: "Já visitei mais de 200 restaurantes pelo Brasil e o Pedacinho do Céu está no meu top 5. A combinação de ambiente, sabor e serviço é imbatível.",
    avatar: "AL",
  },
]

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section className="sand-texture py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[oklch(0.55_0.12_75)] mb-4"
          >
            Depoimentos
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
            O que dizem nossos{" "}
            <span className="italic gold-text">clientes</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-card rounded-3xl p-8 shadow-md border border-border/40 flex flex-col gap-5 relative"
            >
              <Quote
                className="absolute top-6 right-6 w-8 h-8 text-[oklch(0.88_0.06_75)] opacity-40"
                strokeWidth={1}
              />
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#e8c56a] text-[#e8c56a]" />
                ))}
              </div>

              <p className="font-sans text-foreground/80 leading-relaxed text-sm flex-1 italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-sans font-bold text-sm text-white shrink-0"
                  style={{ background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 100%)" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-sans font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="font-sans text-muted-foreground text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

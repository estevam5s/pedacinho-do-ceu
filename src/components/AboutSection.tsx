import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Award, Leaf, Heart } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Ingredientes Premium",
    description: "Apenas o que há de mais fresco e selecionado. Parcerias com pescadores artesanais da região.",
  },
  {
    icon: Leaf,
    title: "Sustentabilidade",
    description: "Respeitamos a natureza. Nosso cardápio segue as épocas de pesca para proteger os mares.",
  },
  {
    icon: Heart,
    title: "Feito com Amor",
    description: "Receitas transmitidas por gerações, com o tempero e o carinho de quem cresceu à beira-mar.",
  },
]

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="historia" className="ocean-gradient py-24 md:py-32 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.03] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/[0.04] translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-20 items-center">
          {/* Left — image block */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="/restaurant-interior.webp"
                alt="Interior do restaurante"
                className="w-full h-full object-cover"
              />
              {/* Decorative border */}
              <div className="absolute inset-0 border border-white/20 rounded-3xl" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl p-5 shadow-2xl flex items-center gap-4"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 100%)" }}
              >
                <Award className="w-7 h-7 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-serif font-bold text-foreground text-lg leading-tight">
                  Melhor Restaurante
                </p>
                <p className="font-sans text-muted-foreground text-xs tracking-wide">
                  Guia Gastronômico Carioca 2024
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — text */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[oklch(0.8_0.08_75)] mb-4"
            >
              Nossa História
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif font-bold text-white leading-tight mb-6"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.8rem)",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              15 anos vivendo{" "}
              <span className="italic gold-text">à beira-mar</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-sans text-white/75 leading-relaxed mb-4"
              style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)" }}
            >
              Fundado em 2009 pela família Mendonça, o Pedacinho do Céu nasceu da paixão
              pelo mar e pela cozinha brasileira. O que começou como uma barraquinha de
              praia se tornou um dos restaurantes mais queridos do Rio de Janeiro.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-sans text-white/75 leading-relaxed mb-10"
              style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)" }}
            >
              Hoje, com uma equipe de chefs premiados e uma vista para o Atlântico, seguimos
              fiéis às raízes: ingredientes frescos do mar, receitas com alma e a hospitalidade
              calorosa que só a culinária carioca tem.
            </motion.p>

            {/* Values */}
            <div className="flex flex-col gap-5">
              {values.map((value, i) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-[#e8c56a]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="font-sans font-semibold text-white text-sm mb-1">
                        {value.title}
                      </p>
                      <p className="font-sans text-white/60 text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Flame, Fish, Waves } from "lucide-react"

const menuItems = [
  {
    category: "Pratos do Mar",
    icon: Fish,
    color: "oklch(0.42 0.14 220)",
    items: [
      {
        name: "Moqueca Capixaba",
        description: "Tradicional moqueca com peixe fresco, dendê, leite de coco, tomate e coentro",
        price: "R$ 89",
        tag: "Mais Pedido",
        image: "/dish-moqueca.webp",
      },
      {
        name: "Camarão Alho e Óleo",
        description: "Camarões gigantes grelhados com azeite, alho dourado e limão siciliano",
        price: "R$ 95",
        tag: "Destaque",
        image: "/dish-shrimp.webp",
      },
      {
        name: "Peixe da Hora",
        description: "Filé do peixe do dia, grelhado ao ponto, acompanhado de legumes e pirão",
        price: "R$ 79",
        image: "/dish-fish.webp",
      },
    ],
  },
  {
    category: "Especiais da Casa",
    icon: Flame,
    color: "oklch(0.6 0.16 30)",
    items: [
      {
        name: "Frutos do Mar Imperial",
        description: "Combinação de lagosta, camarão, lula e mariscos em molho especial da casa",
        price: "R$ 145",
        tag: "Premium",
        image: "/seafood-platter.webp",
      },
    ],
  },
  {
    category: "Drinks & Coquetéis",
    icon: Waves,
    color: "oklch(0.55 0.14 200)",
    items: [
      {
        name: "Caipirinha da Praia",
        description: "Cachaça artesanal, limão taiti fresco e açúcar cristal — do jeito certo",
        price: "R$ 28",
        tag: "Clássico",
        image: "/cocktail.webp",
      },
    ],
  },
]

function MenuCard({
  item,
  index,
}: {
  item: (typeof menuItems)[0]["items"][0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="menu-card-hover group bg-card rounded-3xl overflow-hidden shadow-md border border-border/50 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {item.tag && (
          <div
            className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-sans font-semibold tracking-wider uppercase"
            style={{
              background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 100%)",
              color: "#1a1a1a",
            }}
          >
            {item.tag}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3
          className="font-serif font-bold text-foreground mb-2 leading-tight"
          style={{
            fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          {item.name}
        </h3>
        <p className="font-sans text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
          {item.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
          <span
            className="font-serif font-bold gold-text text-xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {item.price}
          </span>
          <button
            className="px-4 py-2 rounded-full text-xs font-sans font-semibold tracking-widest uppercase transition-all duration-300 border-2 border-[oklch(0.7_0.12_75)] text-[oklch(0.45_0.1_75)] hover:bg-[oklch(0.7_0.12_75)] hover:text-white"
          >
            Pedir
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export function MenuSection() {
  const headRef = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: "-80px" })

  return (
    <section id="menu" className="sand-texture py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div ref={headRef} className="text-center mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[oklch(0.55_0.12_75)] mb-4"
          >
            Nossa Seleção
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif font-bold text-foreground leading-tight mb-5"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            O Melhor do{" "}
            <span className="italic gold-text">Mar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-muted-foreground leading-relaxed max-w-xl mx-auto"
            style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)" }}
          >
            Ingredientes selecionados diariamente dos pescadores locais,
            preparados com técnica e amor pela nossa equipe de chefs.
          </motion.p>
        </div>

        {/* Category sections */}
        {menuItems.map((category) => {
          const Icon = category.icon
          return (
            <div key={category.category} className="mb-16 last:mb-0">
              {/* Category header */}
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: category.color }}
                >
                  <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                </div>
                <h3
                  className="font-serif font-semibold text-foreground"
                  style={{
                    fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {category.category}
                </h3>
                <div className="flex-1 h-px bg-border/60 ml-4" />
              </div>

              {/* Cards grid */}
              <div
                className={`grid gap-6 ${
                  category.items.length === 1
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    : category.items.length === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {category.items.map((item, idx) => (
                  <MenuCard key={item.name} item={item} index={idx} />
                ))}
              </div>
            </div>
          )
        })}

        {/* Full menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#reservas"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-sans font-semibold tracking-widest uppercase text-sm border-2 border-[oklch(0.55_0.12_75)] text-[oklch(0.35_0.1_75)] transition-all duration-300 hover:bg-[oklch(0.55_0.12_75)] hover:text-white hover:scale-105"
          >
            Ver Cardápio Completo
          </a>
        </motion.div>
      </div>
    </section>
  )
}

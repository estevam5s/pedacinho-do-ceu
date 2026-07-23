import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Calendar, Users, Phone, Mail, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ReservationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const timeSlots = ["11:30", "12:00", "12:30", "13:00", "13:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"]
  const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"]

  return (
    <section id="reservas" className="ocean-gradient py-24 md:py-32 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.03] -translate-y-1/2 translate-x-1/3" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — info */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block font-sans text-xs font-semibold tracking-[0.3em] uppercase text-[oklch(0.8_0.08_75)] mb-4"
            >
              Reservas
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
              Reserve sua{" "}
              <span className="italic gold-text">mesa</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-sans text-white/75 leading-relaxed mb-10"
              style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)" }}
            >
              Garanta sua experiência com antecedência. Mesas com vista para o mar
              têm alta demanda, especialmente nos fins de semana e feriados.
            </motion.p>

            {/* Contact info cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-4 border border-white/15">
                <Phone className="w-5 h-5 text-[#e8c56a] shrink-0" />
                <div>
                  <p className="font-sans text-white/60 text-xs tracking-wider uppercase font-medium">Telefone / WhatsApp</p>
                  <p className="font-sans text-white font-medium">(21) 99999-8888</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-4 border border-white/15">
                <Mail className="w-5 h-5 text-[#e8c56a] shrink-0" />
                <div>
                  <p className="font-sans text-white/60 text-xs tracking-wider uppercase font-medium">E-mail</p>
                  <p className="font-sans text-white font-medium">reservas@pedacinhoceu.com.br</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-4 border border-white/15">
                <Calendar className="w-5 h-5 text-[#e8c56a] shrink-0" />
                <div>
                  <p className="font-sans text-white/60 text-xs tracking-wider uppercase font-medium">Horários</p>
                  <p className="font-sans text-white font-medium">Seg – Dom: 11h30 às 23h</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-8 gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500" strokeWidth={1.5} />
                </motion.div>
                <h3
                  className="font-serif font-bold text-foreground text-2xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Reserva Recebida!
                </h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed max-w-xs">
                  Entraremos em contato em breve para confirmar sua mesa. Obrigado por escolher o Pedacinho do Céu!
                </p>
                <Button
                  variant="outline"
                  className="mt-4 rounded-full"
                  onClick={() => setSubmitted(false)}
                >
                  Fazer outra reserva
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3
                  className="font-serif font-bold text-foreground text-xl mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Dados da Reserva
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                      Nome completo
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Seu nome"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="rounded-xl border-border/60 font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="phone" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                      Telefone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="(21) 99999-0000"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      className="rounded-xl border-border/60 font-sans"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                    E-mail
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="rounded-xl border-border/60 font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="date" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                      <Calendar className="inline w-3.5 h-3.5 mr-1" />
                      Data
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="rounded-xl border-border/60 font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="time" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                      Horário
                    </Label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="h-9 rounded-xl border border-border/60 bg-transparent px-3 py-1 text-sm font-sans text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring/40"
                    >
                      <option value="">Escolher</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="guests" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                    <Users className="inline w-3.5 h-3.5 mr-1" />
                    Número de pessoas
                  </Label>
                  <select
                    id="guests"
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className="h-9 rounded-xl border border-border/60 bg-transparent px-3 py-1 text-sm font-sans text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring/40"
                  >
                    {guestOptions.map((g) => (
                      <option key={g} value={g}>{g} {g === "1" ? "pessoa" : "pessoas"}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="notes" className="font-sans text-xs tracking-wider uppercase text-muted-foreground font-semibold">
                    Observações (opcional)
                  </Label>
                  <textarea
                    id="notes"
                    name="notes"
                    placeholder="Alergias, datas especiais, preferências de mesa..."
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    className="rounded-xl border border-border/60 bg-transparent px-3 py-2 text-sm font-sans text-foreground placeholder:text-muted-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl font-sans font-semibold tracking-widest uppercase text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl mt-1"
                  style={{
                    background: "linear-gradient(135deg, #c8973a 0%, #e8c56a 60%, #c8973a 100%)",
                    color: "#1a1a1a",
                    boxShadow: "0 4px 20px rgba(200,151,58,0.35)",
                  }}
                >
                  Confirmar Reserva
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

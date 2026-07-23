import { Utensils, MapPin, Phone, Mail, Clock } from "lucide-react"

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-[oklch(0.10_0.04_220)] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-[oklch(0.7_0.12_75)] flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-[oklch(0.88_0.07_75)] font-serif font-bold text-xl tracking-wide"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Pedacinho do Céu
              </span>
            </div>
          </div>
          <p className="font-sans text-white/55 text-sm leading-relaxed max-w-sm mb-6">
            Gastronomia de excelência à beira-mar. Ingredientes frescos, receitas com alma
            e a hospitalidade que só o Rio sabe oferecer.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center transition-all hover:bg-[oklch(0.7_0.12_75)] hover:border-[oklch(0.7_0.12_75)]"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center transition-all hover:bg-[oklch(0.7_0.12_75)] hover:border-[oklch(0.7_0.12_75)]"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-sans font-semibold text-xs tracking-[0.25em] uppercase text-[oklch(0.8_0.08_75)] mb-5">
            Navegação
          </h4>
          <nav className="flex flex-col gap-3">
            {["Menu", "Nossa História", "Galeria", "Reservas"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="font-sans text-white/60 text-sm hover:text-[oklch(0.88_0.07_75)] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-sans font-semibold text-xs tracking-[0.25em] uppercase text-[oklch(0.8_0.08_75)] mb-5">
            Contato
          </h4>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#e8c56a] shrink-0 mt-0.5" />
              <span className="font-sans text-white/60 text-sm">Av. Vieira Souto, 320<br />Ipanema, Rio de Janeiro</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#e8c56a] shrink-0" />
              <span className="font-sans text-white/60 text-sm">(21) 99999-8888</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#e8c56a] shrink-0" />
              <span className="font-sans text-white/60 text-sm">reservas@pedacinhoceu.com.br</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#e8c56a] shrink-0 mt-0.5" />
              <span className="font-sans text-white/60 text-sm">Seg – Dom<br />11h30 às 23h00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-white/35 text-xs">
            © {new Date().getFullYear()} Pedacinho do Céu. Todos os direitos reservados.
          </p>
          <p className="font-sans text-white/35 text-xs">
            Feito com ❤️ no Rio de Janeiro
          </p>
        </div>
      </div>
    </footer>
  )
}

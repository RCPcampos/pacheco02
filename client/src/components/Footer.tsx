/* ============================================================
   Footer — Dark Brutalism com Samurai Ink Art
   Design: fundo preto profundo, links sociais, WhatsApp CTA
   ============================================================ */
import { Skull, Instagram, Facebook, Youtube, MessageCircle, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const whatsappLink = "https://wa.me/5512982336005";

  return (
    <footer className="bg-black border-t border-white/5 relative overflow-hidden">
      {/* Background skull watermark */}
      <div
        className="absolute bottom-0 right-0 text-white/[0.02] select-none pointer-events-none leading-none"
        style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "30vw" }}
      >
        ☠
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Skull className="w-8 h-8 text-white" strokeWidth={1.5} />
              <div>
                <div
                  className="text-white leading-none tracking-widest"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.6rem" }}
                >
                  PACHECO TEAM
                </div>
                <div
                  className="text-red-500 tracking-[0.3em] text-xs"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Escola de Artes Marciais
                </div>
              </div>
            </div>
            <p
              className="text-white/50 text-base leading-relaxed italic"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              Onde guerreiros são forjados. Onde lendas são escritas. Onde o impossível se torna rotina.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-white tracking-widest text-sm mb-6 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Navegação
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/#historia", label: "Nossa História" },
                { href: "/#titulos", label: "Títulos" },
                { href: "/#missao", label: "Missão & Valores" },
                { href: "/modalidades", label: "Modalidades" },
                { href: "/videos", label: "Vídeos" },
                { href: "/loja", label: "Loja Oficial" },
                { href: "/#contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-red-500 transition-colors text-sm tracking-wider uppercase"
                    style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white tracking-widest text-sm mb-6 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Contato
            </h4>
            <div className="space-y-4 mb-6">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/50 hover:text-green-400 transition-colors group"
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}>
                  +55 12 98233-6005
                </span>
              </a>
              <div className="flex items-center gap-3 text-white/50">
                <MapPin size={18} />
                <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300, fontSize: "0.85rem" }}>
                  São José dos Campos — SP
                </span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-red-500 hover:bg-red-500/10 transition-all duration-300"
              >
                <Youtube size={18} />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/50 hover:text-green-400 hover:border-green-400 hover:bg-green-400/10 transition-all duration-300"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-white/30 text-xs tracking-wider"
            style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
          >
            © 2024 IRON SKULL ACADEMIA — TODOS OS DIREITOS RESERVADOS
          </p>
          <p
            className="text-white/20 text-xs tracking-wider italic"
            style={{ fontFamily: "'Crimson Pro', serif" }}
          >
            "A disciplina é a ponte entre metas e conquistas."
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   Navbar — Dark Brutalism com Samurai Ink Art
   Design: fundo preto, logo caveira, nav links com underline vermelho
   ============================================================ */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Skull } from "lucide-react";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/#historia", label: "História" },
  { href: "/#titulos", label: "Títulos" },
  { href: "/#missao", label: "Missão" },
  { href: "/modalidades", label: "Modalidades" },
  { href: "/videos", label: "Vídeos" },
  { href: "/loja", label: "Loja" },
  { href: "/#contato", label: "Contato" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.includes("#")) {
      const id = href.split("#")[1];
      if (location === "/" || location === "") {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md border-b border-white/5 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" onClick={() => setIsOpen(false)}>
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <Skull
                  className="w-8 h-8 text-white group-hover:text-red-500 transition-colors duration-300"
                  strokeWidth={1.5}
                />
                <div className="absolute inset-0 bg-red-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-white font-bold leading-none tracking-widest"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.4rem" }}
                >
                  PACHECO TEAM
                </span>
                <span
                  className="text-red-500 leading-none tracking-[0.3em]"
                  style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.6rem" }}
                >
                  escola de artes marciais
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (link.href.includes("#")) {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className={`nav-link text-sm tracking-widest uppercase transition-colors duration-300 ${
                  link.href === "/loja"
                    ? "text-red-500 hover:text-red-400 border border-red-500/50 px-4 py-1.5 hover:bg-red-500/10"
                    : "text-white/70 hover:text-white"
                }`}
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 400 }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white hover:text-red-500 transition-colors p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/98 border-t border-white/5 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href.includes("#")) {
                  e.preventDefault();
                  handleNavClick(link.href);
                } else {
                  setIsOpen(false);
                }
              }}
              className="text-white/70 hover:text-white text-lg tracking-widest uppercase transition-colors border-b border-white/5 pb-3"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

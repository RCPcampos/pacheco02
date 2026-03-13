/* ============================================================
   Home Page — Dark Brutalism com Samurai Ink Art
   Seções: Hero, História, Títulos, Missão/Visão/Valores, Contato
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  Skull, Trophy, Target, Eye, Heart, ChevronDown,
  MessageCircle, Instagram, Facebook, Youtube, ArrowRight, Star
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Intersection Observer hook for scroll animations
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const titles = [
  { year: "2024", athlete: "Carlos Silva", title: "Campeão Estadual", modality: "Jiu-Jitsu", category: "Adulto Faixa Preta" },
  { year: "2024", athlete: "Ana Ferreira", title: "Vice-Campeã Nacional", modality: "Taekwondo", category: "Feminino -57kg" },
  { year: "2023", athlete: "Pedro Alves", title: "Campeão Brasileiro", modality: "Judô", category: "Juvenil -73kg" },
  { year: "2023", athlete: "Lucas Mendes", title: "Campeão Pan-Americano", modality: "Hapkido", category: "Adulto Avançado" },
  { year: "2023", athlete: "Mariana Costa", title: "Campeã Estadual", modality: "Jiu-Jitsu", category: "Adulto Faixa Roxa" },
  { year: "2022", athlete: "Rafael Santos", title: "Campeão Mundial", modality: "Taekwondo", category: "Juvenil -68kg" },
  { year: "2022", athlete: "Juliana Lima", title: "Campeã Brasileira", modality: "Judô", category: "Feminino -52kg" },
  { year: "2022", athlete: "Bruno Oliveira", title: "Campeão Estadual", modality: "Hapkido", category: "Adulto Intermediário" },
];

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "MISSÃO",
    text: "Forjar guerreiros completos — não apenas no corpo, mas na mente e no espírito. Transformar cada aluno em sua melhor versão através da disciplina, técnica e perseverança das artes marciais.",
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: "VISÃO",
    text: "Ser reconhecida como a academia de artes marciais de maior excelência do Brasil, formando campeões que carregam os valores do bushido dentro e fora do tatame.",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "VALORES",
    text: "Respeito, disciplina, lealdade, coragem e humildade. Acreditamos que as artes marciais são um caminho de vida — um código de honra que transforma pessoas e comunidades.",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const historySection = useInView();
  const titlesSection = useInView();
  const missionSection = useInView();
  const contactSection = useInView();

  const whatsappLink = "https://wa.me/5512982336005";

  useEffect(() => {
    // Parallax on hero
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with parallax */}
        <div
          ref={heroRef}
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/hero-skull-oRHW4fMeKNgfTQWAHJ8PPR.webp)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />

        {/* Diagonal red line */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(135deg, transparent 49.5%, oklch(0.45 0.22 25 / 0.15) 49.5%, oklch(0.45 0.22 25 / 0.15) 50.5%, transparent 50.5%)",
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div
            className="text-red-500 tracking-[0.5em] text-sm mb-4 animate-fade-in"
            style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
          >
            ONDE GUERREIROS SÃO FORJADOS
          </div>
          <h1
            className="text-white leading-none mb-6 animate-slide-in-up"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(4rem, 12vw, 10rem)",
              letterSpacing: "0.05em",
              textShadow: "0 0 80px rgba(0,0,0,0.8)",
            }}
          >
            IRON SKULL
            <br />
            <span
              className="gold-shimmer"
              style={{ display: "inline-block" }}
            >
              ACADEMIA
            </span>
          </h1>
          <p
            className="text-white/70 text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed italic animate-fade-in"
            style={{ fontFamily: "'Crimson Pro', serif", animationDelay: "0.3s" }}
          >
            Judô · Jiu-Jitsu · Hapkido · Taekwondo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up" style={{ animationDelay: "0.5s" }}>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] group"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
            >
              <MessageCircle size={20} />
              COMECE AGORA
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <Link href="/modalidades">
              <span
                className="inline-flex items-center gap-3 border border-white/30 hover:border-white text-white/70 hover:text-white px-8 py-4 tracking-widest uppercase transition-all duration-300 cursor-pointer"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 400 }}
              >
                NOSSAS MODALIDADES
              </span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-white/40" size={28} />
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-red-600 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "15+", label: "Anos de História" },
              { num: "500+", label: "Atletas Formados" },
              { num: "80+", label: "Títulos Conquistados" },
              { num: "4", label: "Modalidades" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-white text-4xl md:text-5xl leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {stat.num}
                </div>
                <div
                  className="text-white/80 text-xs tracking-widest uppercase mt-1"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HISTÓRIA SECTION ===== */}
      <section id="historia" className="py-24 md:py-32 relative overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.015] select-none pointer-events-none leading-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "50vw", whiteSpace: "nowrap" }}
        >
          LENDA
        </div>

        <div
          ref={historySection.ref}
          className="max-w-5xl mx-auto px-6 relative z-10"
        >
          <div className={`transition-all duration-1000 ${historySection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div
              className="text-red-500 tracking-[0.5em] text-xs mb-4 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
            >
              Nossa Origem
            </div>
            <h2
              className="text-white mb-12"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: 1 }}
            >
              UMA HISTÓRIA
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>ESCRITA COM SUOR</span>
            </h2>
          </div>

          <div className={`grid md:grid-cols-2 gap-12 items-start transition-all duration-1000 delay-200 ${historySection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="space-y-6">
              <p
                className="text-white/80 text-xl leading-relaxed"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                Havia um tempo em que o tatame era apenas um sonho — um retângulo de esperança estendido sobre o chão de uma garagem. Ali, onde o suor se misturava com a determinação, nasceu algo que o mundo ainda não sabia que precisava.
              </p>
              <p
                className="text-white/70 text-lg leading-relaxed italic"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                "Não viemos apenas ensinar golpes. Viemos forjar almas."
              </p>
              <p
                className="text-white/80 text-xl leading-relaxed"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                Cada faixa conquistada aqui não é apenas um pedaço de tecido — é a prova viva de que o impossível se dobra diante da perseverança. Cada queda foi um ensinamento. Cada levantada, uma vitória silenciosa que nenhum troféu pode capturar.
              </p>
            </div>
            <div className="space-y-6">
              <p
                className="text-white/80 text-xl leading-relaxed"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                Ao longo de mais de quinze anos, vimos crianças se tornarem campeões. Vimos adultos encontrarem a si mesmos no silêncio do dojo. Vimos famílias se unirem pelo mesmo código de honra que atravessa séculos de tradição marcial.
              </p>
              <p
                className="text-white/80 text-xl leading-relaxed"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                A Iron Skull não é uma academia. É um chamado. É o lugar onde o ordinário entra e o extraordinário emerge — temperado pelo fogo da disciplina, moldado pelas mãos de mestres que dedicaram suas vidas à arte do combate e à ciência da transformação humana.
              </p>
              <div className="border-l-2 border-red-500 pl-6">
                <p
                  className="text-white/60 text-lg leading-relaxed italic"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  "Aqui, a caveira não representa a morte — representa a imortalidade de quem escolheu viver com propósito, com honra, com arte."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TÍTULOS SECTION ===== */}
      <section id="titulos" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.45 0.22 25), transparent)" }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.45 0.22 25), transparent)" }}
        />

        <div
          ref={titlesSection.ref}
          className="max-w-7xl mx-auto px-6"
        >
          <div className={`text-center mb-16 transition-all duration-1000 ${titlesSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div
              className="text-red-500 tracking-[0.5em] text-xs mb-4 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
            >
              Palmarés
            </div>
            <h2
              className="text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: 1 }}
            >
              HALL DA
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>GLÓRIA</span>
            </h2>
            <p
              className="text-white/50 text-lg mt-4 max-w-xl mx-auto"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              Cada título é a prova de que a excelência não é acidente — é o resultado de incontáveis horas de dedicação.
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-1000 delay-200 ${titlesSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {titles.map((title, i) => (
              <div
                key={i}
                className="border border-white/5 bg-white/[0.02] p-6 hover:border-yellow-500/30 hover:bg-yellow-500/[0.03] transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-yellow-500 group-hover:h-full transition-all duration-500" />
                <div className="flex items-start justify-between mb-3">
                  <Trophy className="text-yellow-500/60 group-hover:text-yellow-500 transition-colors" size={20} />
                  <span
                    className="text-white/30 text-xs tracking-widest"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {title.year}
                  </span>
                </div>
                <div
                  className="text-yellow-500 text-xs tracking-widest uppercase mb-2"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                >
                  {title.modality}
                </div>
                <div
                  className="text-white text-lg leading-tight mb-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
                >
                  {title.title}
                </div>
                <div
                  className="text-white/60 text-sm"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {title.athlete}
                </div>
                <div
                  className="text-white/30 text-xs mt-1"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                >
                  {title.category}
                </div>
              </div>
            ))}
          </div>

          {/* Total counter */}
          <div className={`mt-12 text-center transition-all duration-1000 delay-400 ${titlesSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-flex items-center gap-4 border border-yellow-500/20 px-8 py-4 bg-yellow-500/[0.03]">
              <Star className="text-yellow-500" size={20} />
              <span
                className="text-white/60 text-sm tracking-widest uppercase"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
              >
                E muitos outros títulos em construção — nossa história ainda está sendo escrita
              </span>
              <Star className="text-yellow-500" size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISSÃO / VISÃO / VALORES ===== */}
      <section id="missao" className="py-24 md:py-32 relative overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.015] select-none pointer-events-none leading-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "40vw" }}
        >
          道
        </div>

        <div
          ref={missionSection.ref}
          className="max-w-7xl mx-auto px-6 relative z-10"
        >
          <div className={`text-center mb-16 transition-all duration-1000 ${missionSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div
              className="text-red-500 tracking-[0.5em] text-xs mb-4 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
            >
              Nossa Essência
            </div>
            <h2
              className="text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: 1 }}
            >
              MISSÃO, VISÃO
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>E VALORES</span>
            </h2>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-200 ${missionSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {values.map((item, i) => (
              <div
                key={i}
                className="relative border border-white/5 bg-white/[0.02] p-8 hover:border-red-500/30 transition-all duration-500 group overflow-hidden"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Number decoration */}
                <div
                  className="absolute top-4 right-6 text-white/5 group-hover:text-white/10 transition-colors"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "5rem", lineHeight: 1 }}
                >
                  0{i + 1}
                </div>

                <div className="text-red-500 mb-6 relative z-10">
                  {item.icon}
                </div>
                <h3
                  className="text-white text-3xl mb-4 relative z-10"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-white/60 text-base leading-relaxed relative z-10"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MODALIDADES PREVIEW ===== */}
      <section className="py-16 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <h2
              className="text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1 }}
            >
              NOSSAS MODALIDADES
            </h2>
            <Link href="/modalidades">
              <span
                className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 tracking-widest uppercase text-sm transition-colors cursor-pointer group"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                VER TODAS
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "JUDÔ", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/judo-art-PWaCJc5cPomeXoVVFQF9nZ.webp", kanji: "柔道" },
              { name: "JIU-JITSU", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/jiujitsu-art-GdkRj423Jf5XfJSwMagnBR.webp", kanji: "柔術" },
              { name: "HAPKIDO", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/hapkido-art-4235bEYh5UV5m8K3JPeuNG.webp", kanji: "합기도" },
              { name: "TAEKWONDO", img: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/taekwondo-art-2e6aPmjEvLE9zEnpCbph3g.webp", kanji: "태권도" },
            ].map((mod) => (
              <Link key={mod.name} href="/modalidades">
                <div className="relative aspect-square overflow-hidden group cursor-pointer">
                  <img
                    src={mod.img}
                    alt={mod.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <div
                    className="absolute top-4 right-4 text-white/10 group-hover:text-white/20 transition-colors"
                    style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: "2rem" }}
                  >
                    {mod.kanji}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div
                      className="text-white text-xl"
                      style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em" }}
                    >
                      {mod.name}
                    </div>
                    <div className="w-0 group-hover:w-full h-0.5 bg-red-500 transition-all duration-500" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTATO SECTION ===== */}
      <section id="contato" className="py-24 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, oklch(0.45 0.22 25 / 0.08) 0%, transparent 70%)",
          }}
        />

        <div
          ref={contactSection.ref}
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
        >
          <div className={`transition-all duration-1000 ${contactSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div
              className="text-red-500 tracking-[0.5em] text-xs mb-4 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
            >
              Junte-se a Nós
            </div>
            <h2
              className="text-white mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: 1 }}
            >
              PRONTO PARA
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>SUA JORNADA?</span>
            </h2>
            <p
              className="text-white/60 text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              O tatame aguarda. Seus limites estão prestes a ser redefinidos. Entre em contato e dê o primeiro passo rumo à sua melhor versão.
            </p>

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-green-600 hover:bg-green-500 text-white px-10 py-5 text-lg tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,197,94,0.4)] mb-8 group"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
            >
              <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
              FALAR NO WHATSAPP
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <div className="text-white/30 text-sm mb-8" style={{ fontFamily: "'Oswald', sans-serif" }}>
              +55 12 98233-6005
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6">
              {[
                { icon: <Instagram size={22} />, href: "https://instagram.com", label: "Instagram" },
                { icon: <Facebook size={22} />, href: "https://facebook.com", label: "Facebook" },
                { icon: <Youtube size={22} />, href: "https://youtube.com", label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 text-white/40 hover:text-red-500 transition-colors group"
                >
                  <div className="w-12 h-12 border border-white/10 group-hover:border-red-500/50 flex items-center justify-center transition-colors">
                    {social.icon}
                  </div>
                  <span
                    className="text-xs tracking-widest"
                    style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                  >
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

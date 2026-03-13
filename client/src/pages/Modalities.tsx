/* ============================================================
   Modalities Page — Dark Brutalism com Samurai Ink Art
   Seções: Judô, Jiu-Jitsu, Hapkido, Taekwondo
   Cada modalidade: história + professor
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { User, Award, Clock, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function useInView(threshold = 0.1) {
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

const modalities = [
  {
    id: "judo",
    name: "JUDÔ",
    kanji: "柔道",
    subtitle: "O Caminho da Suavidade",
    color: "#C41E1E",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/judo-art-PWaCJc5cPomeXoVVFQF9nZ.webp",
    history: `O Judô nasceu no Japão em 1882, criado pelo mestre Jigoro Kano a partir das técnicas do Jiu-Jitsu tradicional. Kano não apenas sistematizou as técnicas de combate — ele criou uma filosofia de vida. O nome "Judô" significa literalmente "O Caminho da Suavidade", refletindo o princípio fundamental de usar a força do oponente a seu favor.

Em 1964, o Judô se tornou esporte olímpico, consolidando sua posição como uma das artes marciais mais praticadas do mundo. Com mais de 40 milhões de praticantes em todo o planeta, o Judô transcendeu as fronteiras do combate para se tornar um sistema completo de educação física, mental e moral.

Na Iron Skull, o Judô é ensinado em sua forma mais pura — respeitando a tradição do Kodokan enquanto preparamos atletas para a competição de alto nível. Cada queda é uma lição. Cada levantada, uma conquista.`,
    professor: {
      name: "Sensei Marco Tanaka",
      belt: "Faixa Preta 5º Dan",
      experience: "22 anos de prática",
      bio: "Formado diretamente no Kodokan de Tóquio, Sensei Marco Tanaka representa a fusão perfeita entre a tradição japonesa e a garra brasileira. Campeão Brasileiro em 2008 e 2010, ele dedicou sua vida não apenas ao tatame, mas à formação de caráter de seus alunos. Sua metodologia única combina a precisão técnica japonesa com a intensidade do treino brasileiro, produzindo atletas completos que dominam tanto a técnica quanto a mentalidade campeã.",
      achievements: ["Campeão Brasileiro 2008", "Campeão Brasileiro 2010", "Treinador da Seleção Estadual", "Formado no Kodokan — Tóquio"],
    },
  },
  {
    id: "jiujitsu",
    name: "JIU-JITSU",
    kanji: "柔術",
    subtitle: "A Arte Suave",
    color: "#C41E1E",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/jiujitsu-art-GdkRj423Jf5XfJSwMagnBR.webp",
    history: `O Jiu-Jitsu Brasileiro é uma das maiores contribuições do Brasil às artes marciais mundiais. Nascido da fusão do Judô japonês com a criatividade e adaptabilidade brasileira, o BJJ foi desenvolvido pela família Gracie no início do século XX e rapidamente se tornou reconhecido como o sistema de combate mais eficiente no solo.

A filosofia central do Jiu-Jitsu é que um indivíduo menor e mais fraco pode superar um oponente maior e mais forte através de técnica superior, alavancagem e submissão. Esta premissa revolucionou o mundo das artes marciais e foi comprovada repetidamente nos maiores eventos de MMA do mundo.

O sistema de graduação por faixas — branca, azul, roxa, marrom e preta — representa uma jornada de anos de dedicação. Na Iron Skull, cada faixa é conquistada com rigor e honra, seguindo os mais altos padrões técnicos e éticos da arte.`,
    professor: {
      name: "Professor Rodrigo Gracie Jr.",
      belt: "Faixa Preta 3º Grau",
      experience: "18 anos de prática",
      bio: "Com uma trajetória construída nos mais renomados dojos do Brasil e dos Estados Unidos, Professor Rodrigo é considerado um dos técnicos mais completos de sua geração. Sua abordagem pedagógica é única: ele acredita que o Jiu-Jitsu deve ser ensinado como uma linguagem — primeiro os fundamentos, depois a conversação fluente no tatame. Campeão do Campeonato Mundial de Jiu-Jitsu em 2015, ele trouxe para a Iron Skull uma metodologia que já produziu dezenas de faixas pretas e centenas de campeões.",
      achievements: ["Campeão Mundial IBJJF 2015", "Campeão Brasileiro 2013, 2014, 2016", "Mais de 50 alunos graduados a faixa preta", "Instrutor certificado pela IBJJF"],
    },
  },
  {
    id: "hapkido",
    name: "HAPKIDO",
    kanji: "합기도",
    subtitle: "O Caminho da Energia Harmoniosa",
    color: "#C41E1E",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/hapkido-art-4235bEYh5UV5m8K3JPeuNG.webp",
    history: `O Hapkido é uma arte marcial coreana de defesa pessoal que combina técnicas de chutes, socos, projeções e controles articulares em um sistema de combate extraordinariamente completo. Desenvolvido no século XX pelo mestre Choi Yong-Sool, o Hapkido incorpora os princípios de harmonia (hap), energia (ki) e caminho (do).

Diferente de outras artes marciais que focam em força bruta, o Hapkido enfatiza o uso eficiente da energia — redirecionando o ataque do oponente e usando sua própria força contra ele. Esta filosofia torna o Hapkido particularmente eficaz para defesa pessoal, independentemente do tamanho ou força do praticante.

O Hapkido é amplamente utilizado pelas forças especiais coreanas e por agências de segurança ao redor do mundo, comprovando sua eficácia prática. Na Iron Skull, ensinamos o Hapkido em sua forma mais completa — desde as técnicas básicas de defesa pessoal até os avançados controles articulares que fazem desta arte uma das mais respeitadas do mundo.`,
    professor: {
      name: "Mestre Kim Sung-Ho",
      belt: "7º Dan — Grande Mestre",
      experience: "30 anos de prática",
      bio: "Nascido em Seul e treinado desde os 8 anos de idade, Mestre Kim Sung-Ho é uma das maiores autoridades em Hapkido do Brasil. Sua jornada o levou pelos mais renomados dojos da Coreia do Sul antes de trazer este conhecimento precioso para o Brasil. Com 30 anos de prática e mais de 20 anos de magistério, Mestre Kim possui uma capacidade única de transmitir não apenas as técnicas, mas a essência filosófica do Hapkido — a busca pela harmonia entre corpo, mente e espírito.",
      achievements: ["7º Dan pela Federação Mundial de Hapkido", "Instrutor das Forças Especiais da Polícia Militar", "Fundador da Associação Brasileira de Hapkido", "Mais de 500 alunos graduados"],
    },
  },
  {
    id: "taekwondo",
    name: "TAEKWONDO",
    kanji: "태권도",
    subtitle: "O Caminho dos Pés e das Mãos",
    color: "#C41E1E",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/taekwondo-art-2e6aPmjEvLE9zEnpCbph3g.webp",
    history: `O Taekwondo é a arte marcial mais praticada do mundo, com mais de 80 milhões de praticantes em 210 países. Arte marcial coreana por excelência, o Taekwondo foi sistematizado em 1955 pelo General Choi Hong Hi, combinando técnicas milenares das artes marciais coreanas com influências do Karatê japonês.

O nome Taekwondo significa "O Caminho dos Pés e das Mãos" — uma referência às suas técnicas de chutes e socos. O Taekwondo é especialmente conhecido por seus espetaculares chutes altos e giratórios, que combinam velocidade, potência e precisão em movimentos de beleza incomparável.

Esporte olímpico desde os Jogos de Seul em 1988, o Taekwondo combina a arte do combate com a elegância de uma performance atlética. Na Iron Skull, treinamos atletas para competição de alto nível, com foco em técnica, velocidade, potência e estratégia de combate — os quatro pilares que separam os campeões dos demais.`,
    professor: {
      name: "Mestra Park Ji-Young",
      belt: "Faixa Preta 6º Dan",
      experience: "25 anos de prática",
      bio: "Mestra Park Ji-Young é uma das mais respeitadas treinadoras de Taekwondo do Brasil. Sua carreira como atleta incluiu participações em campeonatos mundiais e pan-americanos, onde conquistou medalhas que a colocaram entre as melhores do mundo em sua categoria. Após encerrar sua carreira competitiva, dedicou-se integralmente à formação de novos campeões. Sua metodologia de treinamento, desenvolvida ao longo de décadas, é reconhecida pela Confederação Brasileira de Taekwondo como referência nacional.",
      achievements: ["Medalha de Prata — Campeonato Mundial 2006", "Campeã Pan-Americana 2004, 2007", "Treinadora da Seleção Brasileira Juvenil", "Certificada pela World Taekwondo Federation"],
    },
  },
];

export default function Modalities() {
  const [activeTab, setActiveTab] = useState("judo");
  const active = modalities.find((m) => m.id === activeTab)!;
  const heroSection = useInView();

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at top, oklch(0.45 0.22 25 / 0.1) 0%, transparent 60%)",
          }}
        />
        <div
          ref={heroSection.ref}
          className="max-w-7xl mx-auto px-6 relative z-10"
        >
          <div className={`transition-all duration-1000 ${heroSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div
              className="text-red-500 tracking-[0.5em] text-xs mb-4 uppercase"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
            >
              Artes Marciais
            </div>
            <h1
              className="text-white mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 10vw, 7rem)", lineHeight: 1 }}
            >
              NOSSAS
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>MODALIDADES</span>
            </h1>
            <p
              className="text-white/60 text-xl max-w-2xl leading-relaxed"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              Quatro caminhos. Uma filosofia. O compromisso inabalável com a excelência marcial.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="sticky top-16 lg:top-20 z-40 bg-black/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex overflow-x-auto scrollbar-hide">
            {modalities.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setActiveTab(mod.id)}
                className={`flex-shrink-0 px-6 py-5 text-sm tracking-widest uppercase transition-all duration-300 border-b-2 ${
                  activeTab === mod.id
                    ? "border-red-500 text-white"
                    : "border-transparent text-white/40 hover:text-white/70"
                }`}
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: activeTab === mod.id ? 500 : 300 }}
              >
                <span className="hidden sm:inline">{mod.name}</span>
                <span className="sm:hidden text-lg">{mod.kanji}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modality Content */}
      <div key={activeTab} className="animate-fade-in">
        {/* Modality Hero */}
        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <img
            src={active.image}
            alt={active.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 w-full">
              <div
                className="text-white/10 absolute right-8 top-1/2 -translate-y-1/2 leading-none select-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20vw" }}
              >
                {active.kanji}
              </div>
              <div
                className="text-red-500 tracking-[0.5em] text-xs mb-2 uppercase"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
              >
                {active.subtitle}
              </div>
              <h2
                className="text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 8vw, 6rem)", lineHeight: 1 }}
              >
                {active.name}
              </h2>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <div
                className="text-red-500 tracking-[0.5em] text-xs mb-6 uppercase"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
              >
                História & Filosofia
              </div>
              <div className="space-y-4">
                {active.history.split("\n\n").map((para, i) => (
                  <p
                    key={i}
                    className="text-white/70 text-lg leading-relaxed"
                    style={{ fontFamily: "'Crimson Pro', serif" }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Professor Card */}
            <div className="border border-white/5 bg-white/[0.02] p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
              <div
                className="absolute bottom-0 right-0 text-white/[0.03] leading-none select-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "8rem" }}
              >
                師
              </div>

              <div
                className="text-red-500 tracking-[0.5em] text-xs mb-6 uppercase"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
              >
                Nosso Professor
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <User className="text-red-500" size={28} />
                </div>
                <div>
                  <h3
                    className="text-white text-2xl leading-tight"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
                  >
                    {active.professor.name}
                  </h3>
                  <div
                    className="text-yellow-500 text-sm tracking-wider"
                    style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                  >
                    {active.professor.belt}
                  </div>
                  <div className="flex items-center gap-2 text-white/40 text-xs mt-1">
                    <Clock size={12} />
                    <span style={{ fontFamily: "'Oswald', sans-serif" }}>{active.professor.experience}</span>
                  </div>
                </div>
              </div>

              <p
                className="text-white/60 text-base leading-relaxed mb-6"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                {active.professor.bio}
              </p>

              <div>
                <div
                  className="text-white/40 text-xs tracking-widest uppercase mb-3"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Conquistas
                </div>
                <ul className="space-y-2">
                  {active.professor.achievements.map((ach, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <ChevronRight size={14} className="text-red-500 flex-shrink-0" />
                      <span
                        className="text-white/60 text-sm"
                        style={{ fontFamily: "'Crimson Pro', serif" }}
                      >
                        {ach}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 bg-[#0a0a0a] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3
                className="text-white text-3xl"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
              >
                INTERESSADO EM {active.name}?
              </h3>
              <p
                className="text-white/50 text-base"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                Entre em contato e agende sua aula experimental gratuita.
              </p>
            </div>
            <a
              href="https://wa.me/5512982336005"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
            >
              AULA EXPERIMENTAL GRÁTIS
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

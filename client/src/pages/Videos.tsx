/* ============================================================
   Videos Gallery Page — Dark Brutalism com Samurai Ink Art
   Galeria de vídeos com as melhores lutas e momentos
   ============================================================ */
import { useState, useRef, useEffect } from "react";
import { Play, X, Filter } from "lucide-react";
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

interface Video {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  date: string;
  athlete?: string;
  achievement?: string;
}

const videos: Video[] = [
  {
    id: 1,
    title: "Campeão Estadual de Jiu-Jitsu 2024",
    description: "Carlos Silva conquista o título estadual em uma luta épica contra o campeão anterior. Técnica impecável e determinação sem limites.",
    category: "Jiu-Jitsu",
    thumbnail: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "15 de Março, 2024",
    athlete: "Carlos Silva",
    achievement: "Campeão Estadual",
  },
  {
    id: 2,
    title: "Luta Épica: Judô Nacional 2023",
    description: "Pedro Alves enfrenta o favorito em uma disputa acirrada pelo título brasileiro. Cada movimento conta nesta batalha de gigantes.",
    category: "Judô",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "22 de Novembro, 2023",
    athlete: "Pedro Alves",
    achievement: "Campeão Brasileiro",
  },
  {
    id: 3,
    title: "Taekwondo: Velocidade e Precisão",
    description: "Ana Ferreira demonstra a elegância e força do Taekwondo em sua jornada rumo ao pódio nacional. Chutes perfeitos, timing impecável.",
    category: "Taekwondo",
    thumbnail: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "8 de Outubro, 2024",
    athlete: "Ana Ferreira",
    achievement: "Vice-Campeã Nacional",
  },
  {
    id: 4,
    title: "Hapkido Pan-Americano 2023",
    description: "Lucas Mendes leva o ouro para o Brasil em competição internacional. Uma performance que marca a história da academia.",
    category: "Hapkido",
    thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "5 de Setembro, 2023",
    athlete: "Lucas Mendes",
    achievement: "Campeão Pan-Americano",
  },
  {
    id: 5,
    title: "Treino Intenso: Preparação para Competição",
    description: "Veja como nossos atletas se preparam nos bastidores. Suor, determinação e técnica em cada movimento do treino.",
    category: "Treino",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "20 de Fevereiro, 2024",
    achievement: "Behind the Scenes",
  },
  {
    id: 6,
    title: "Jiu-Jitsu Feminino: Força e Técnica",
    description: "Mariana Costa domina o tatame com uma performance que inspira todas as mulheres guerreiras da academia.",
    category: "Jiu-Jitsu",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "12 de Agosto, 2023",
    athlete: "Mariana Costa",
    achievement: "Campeã Estadual",
  },
  {
    id: 7,
    title: "Judô Juvenil: O Futuro da Academia",
    description: "Juliana Lima, com apenas 17 anos, já mostra o talento que a levará aos pódios maiores. Técnica refinada e mentalidade de campeã.",
    category: "Judô",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "3 de Julho, 2022",
    athlete: "Juliana Lima",
    achievement: "Campeã Brasileira",
  },
  {
    id: 8,
    title: "Taekwondo Mundial: Rafael no Topo",
    description: "Rafael Santos conquista o título mundial em uma apresentação memorável. O auge da carreira de um guerreiro.",
    category: "Taekwondo",
    thumbnail: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "15 de Maio, 2022",
    athlete: "Rafael Santos",
    achievement: "Campeão Mundial",
  },
  {
    id: 9,
    title: "Hapkido: Defesa e Controle",
    description: "Bruno Oliveira demonstra a essência do Hapkido — usar a força do adversário contra ele mesmo. Técnica pura e efetiva.",
    category: "Hapkido",
    thumbnail: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "28 de Junho, 2022",
    athlete: "Bruno Oliveira",
    achievement: "Campeão Estadual",
  },
  {
    id: 10,
    title: "Cerimônia de Graduação: Novos Faixas",
    description: "Momento solene onde novos guerreiros recebem suas faixas. Cada cor representa anos de dedicação e sacrifício.",
    category: "Cerimônia",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "10 de Dezembro, 2023",
    achievement: "Celebração",
  },
  {
    id: 11,
    title: "Jiu-Jitsu: Luta Técnica e Estratégica",
    description: "Uma batalha onde cada movimento é calculado. Jiu-Jitsu é xadrez corporal, e nossos atletas são mestres.",
    category: "Jiu-Jitsu",
    thumbnail: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "7 de Janeiro, 2024",
    achievement: "Competição Regional",
  },
  {
    id: 12,
    title: "Judô: Harmonia e Força",
    description: "O Judô em sua forma mais pura. Observe como nossos atletas dominam a arte da suavidade e transformam força em técnica.",
    category: "Judô",
    thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "19 de Fevereiro, 2024",
    achievement: "Treino Avançado",
  },
];

const categories = ["Todos", "Jiu-Jitsu", "Judô", "Taekwondo", "Hapkido", "Treino", "Cerimônia"];

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const heroSection = useInView();
  const videosSection = useInView();

  const filteredVideos = activeCategory === "Todos"
    ? videos
    : videos.filter((v) => v.category === activeCategory);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90" onClick={() => setSelectedVideo(null)} />
          <div className="relative bg-[#0d0d0d] border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-10"
            >
              <X size={24} />
            </button>
            <div className="aspect-video w-full bg-black">
              <iframe
                width="100%"
                height="100%"
                src={selectedVideo.videoUrl}
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-8">
              <div
                className="text-red-500 text-xs tracking-widest uppercase mb-2"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
              >
                {selectedVideo.category}
              </div>
              <h2
                className="text-white text-3xl mb-3 leading-tight"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
              >
                {selectedVideo.title}
              </h2>
              <p
                className="text-white/60 text-base leading-relaxed mb-6"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                {selectedVideo.description}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {selectedVideo.athlete && (
                  <div className="border-l-2 border-red-500 pl-4">
                    <div
                      className="text-white/40 text-xs tracking-widest uppercase"
                      style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                      Atleta
                    </div>
                    <div className="text-white text-lg" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      {selectedVideo.athlete}
                    </div>
                  </div>
                )}
                {selectedVideo.achievement && (
                  <div className="border-l-2 border-red-500 pl-4">
                    <div
                      className="text-white/40 text-xs tracking-widest uppercase"
                      style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                      Conquista
                    </div>
                    <div className="text-white text-lg" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      {selectedVideo.achievement}
                    </div>
                  </div>
                )}
              </div>
              <div
                className="text-white/40 text-sm"
                style={{ fontFamily: "'Crimson Pro', serif" }}
              >
                📅 {selectedVideo.date}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at top right, oklch(0.45 0.22 25 / 0.08) 0%, transparent 60%)",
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
              Galeria de Vídeos
            </div>
            <h1
              className="text-white mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 10vw, 7rem)", lineHeight: 1 }}
            >
              LUTAS &
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>MOMENTOS</span>
            </h1>
            <p
              className="text-white/60 text-xl max-w-2xl leading-relaxed"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              Reviva as maiores vitórias, as lutas mais épicas e os momentos que definiram a história da Pacheco Team. Cada vídeo é um capítulo da nossa jornada.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="sticky top-16 lg:top-20 z-40 bg-black/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Filter size={18} className="text-red-500" />
            <span
              className="text-white text-sm tracking-widest uppercase"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              Filtrar por
            </span>
          </div>
          <div className="flex overflow-x-auto gap-2 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 text-xs tracking-widest uppercase transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-red-600 text-white"
                    : "border border-white/10 text-white/50 hover:text-white hover:border-white/30"
                }`}
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Videos Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div
          ref={videosSection.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ${videosSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="video-card border border-white/5 bg-white/[0.02] overflow-hidden group cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                    <Play size={28} className="text-white ml-1" fill="white" />
                  </div>
                </div>

                <div
                  className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 tracking-widest"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  {video.category}
                </div>
              </div>

              <div className="p-5">
                <h3
                  className="text-white text-lg leading-tight mb-2"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  {video.title}
                </h3>
                <p
                  className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-2"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {video.description}
                </p>
                <div className="flex items-center justify-between">
                  {video.athlete ? (
                    <div>
                      <div
                        className="text-white/40 text-xs tracking-widest"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                      >
                        ATLETA
                      </div>
                      <div
                        className="text-white text-sm"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {video.athlete}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div
                        className="text-white/40 text-xs tracking-widest"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                      >
                        DATA
                      </div>
                      <div
                        className="text-white text-sm"
                        style={{ fontFamily: "'Crimson Pro', serif" }}
                      >
                        {video.date.split(",")[1]?.trim()}
                      </div>
                    </div>
                  )}
                  <div
                    className="text-white/40 text-xs text-right"
                    style={{ fontFamily: "'Crimson Pro', serif" }}
                  >
                    {video.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-20">
            <div
              className="text-white/40 text-lg"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              Nenhum vídeo encontrado nesta categoria.
            </div>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, oklch(0.45 0.22 25 / 0.06) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1 }}
          >
            TEM UMA LUTA ÉPICA?
          </h2>
          <p
            className="text-white/60 text-lg mb-8"
            style={{ fontFamily: "'Crimson Pro', serif" }}
          >
            Quer compartilhar sua vitória ou momento especial? Entre em contato conosco para adicionar seu vídeo à galeria.
          </p>
          <a
            href="https://wa.me/5512982336005"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]"
            style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
          >
            ENVIAR VÍDEO
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

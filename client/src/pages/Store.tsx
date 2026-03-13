/* ============================================================
   Store Page — Dark Brutalism com Samurai Ink Art
   Loja virtual com produtos personalizados Iron Skull
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { ShoppingCart, X, Plus, Minus, MessageCircle, ArrowRight, Tag, Shield } from "lucide-react";
import { toast } from "sonner";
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

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
  sizes?: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "Kimono Iron Skull — Branco",
    description: "Kimono premium bordado com a caveira Iron Skull. Tecido 100% algodão ripstop, reforçado nas costuras. Ideal para treinos e competições.",
    price: 389.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/kimono-product-Ju9orXn9bLKT3TK2qXxFtQ.webp",
    category: "Uniformes",
    badge: "MAIS VENDIDO",
    sizes: ["A1", "A2", "A3", "A4", "M1", "M2", "M3", "F1", "F2"],
  },
  {
    id: 2,
    name: "Kimono Iron Skull — Preto",
    description: "Versão preta do kimono oficial. Bordado em branco com a caveira Iron Skull. Tecido premium de alta resistência para treinos intensos.",
    price: 419.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/kimono-product-Ju9orXn9bLKT3TK2qXxFtQ.webp",
    category: "Uniformes",
    sizes: ["A1", "A2", "A3", "A4", "M1", "M2", "M3", "F1", "F2"],
  },
  {
    id: 3,
    name: "Mochila Tática Iron Skull",
    description: "Mochila tática de alta capacidade (45L) com patch bordado da caveira. Compartimentos para kimono, equipamentos e notebook. Material resistente à água.",
    price: 279.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/bag-product-Aek2VhGRrMmkZcYcm4tBwX.webp",
    category: "Acessórios",
    badge: "NOVO",
  },
  {
    id: 4,
    name: "Garrafinha Térmica Iron Skull",
    description: "Garrafa de aço inox 750ml com gravação a laser da caveira Iron Skull. Mantém a temperatura por até 24h. Perfeita para os treinos mais intensos.",
    price: 129.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/bottle-product-UtFVMAPSKhP6JaeWAoBn6C.webp",
    category: "Acessórios",
  },
  {
    id: 5,
    name: "Camiseta Dry-Fit Iron Skull",
    description: "Camiseta de treino em tecido dry-fit com estampa exclusiva da caveira Iron Skull. Leve, respirável e com proteção UV. Ideal para treinos e uso casual.",
    price: 89.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/kimono-product-Ju9orXn9bLKT3TK2qXxFtQ.webp",
    category: "Vestuário",
    sizes: ["P", "M", "G", "GG", "XGG"],
  },
  {
    id: 6,
    name: "Faixa Personalizada Iron Skull",
    description: "Faixa personalizada com bordado do seu nome e a caveira Iron Skull. Disponível em todas as cores de graduação. Tecido de alta qualidade.",
    price: 69.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/kimono-product-Ju9orXn9bLKT3TK2qXxFtQ.webp",
    category: "Uniformes",
  },
  {
    id: 7,
    name: "Boné Iron Skull — Snapback",
    description: "Boné snapback com bordado 3D da caveira Iron Skull. Aba reta, regulagem traseira. Material premium, confortável para uso diário.",
    price: 79.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/bag-product-Aek2VhGRrMmkZcYcm4tBwX.webp",
    category: "Acessórios",
  },
  {
    id: 8,
    name: "Kit Completo Iron Skull",
    description: "Kit completo do guerreiro: Kimono branco + Mochila tática + Garrafinha térmica. Tudo personalizado com a marca Iron Skull. Economia de 20%.",
    price: 649.90,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663433797927/Vn3t49ymaYbZAGkMTs4C9N/kimono-product-Ju9orXn9bLKT3TK2qXxFtQ.webp",
    category: "Kits",
    badge: "MELHOR VALOR",
  },
];

const categories = ["Todos", "Uniformes", "Acessórios", "Vestuário", "Kits"];

interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export default function Store() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const heroSection = useInView();
  const productsSection = useInView();

  const filteredProducts = activeCategory === "Todos"
    ? products
    : products.filter((p) => p.category === activeCategory);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, size?: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.selectedSize === size);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.selectedSize === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    toast.success(`${product.name} adicionado ao carrinho!`, {
      style: { background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", color: "white" },
    });
    setSelectedProduct(null);
    setSelectedSize("");
  };

  const removeFromCart = (id: number, size?: string) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.selectedSize === size)));
  };

  const updateQuantity = (id: number, size: string | undefined, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.selectedSize === size
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleWhatsAppOrder = () => {
    const items = cart.map((i) => `• ${i.name}${i.selectedSize ? ` (${i.selectedSize})` : ""} x${i.quantity} — R$ ${(i.price * i.quantity).toFixed(2).replace(".", ",")}`).join("\n");
    const message = `Olá! Gostaria de fazer um pedido na Iron Skull Academia:\n\n${items}\n\nTotal: R$ ${cartTotal.toFixed(2).replace(".", ",")}\n\nPoderia me ajudar com as formas de pagamento e entrega?`;
    const url = `https://wa.me/5512982336005?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />

      {/* Cart Sidebar */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${cartOpen ? "visible" : "invisible"}`}
      >
        <div
          className={`absolute inset-0 bg-black/80 transition-opacity duration-300 ${cartOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setCartOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#0d0d0d] border-l border-white/5 flex flex-col transition-transform duration-300 ${cartOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-6 border-b border-white/5">
            <h3
              className="text-white text-2xl"
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em" }}
            >
              SEU CARRINHO
            </h3>
            <button onClick={() => setCartOpen(false)} className="text-white/50 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingCart className="mx-auto text-white/20 mb-4" size={48} />
                <p className="text-white/40" style={{ fontFamily: "'Crimson Pro', serif" }}>
                  Seu carrinho está vazio
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 border-b border-white/5 pb-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover" />
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-white text-sm leading-tight mb-1 truncate"
                      style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                      {item.name}
                    </div>
                    {item.selectedSize && (
                      <div className="text-white/40 text-xs" style={{ fontFamily: "'Oswald', sans-serif" }}>
                        Tamanho: {item.selectedSize}
                      </div>
                    )}
                    <div className="text-red-500 text-sm mt-1" style={{ fontFamily: "'Oswald', sans-serif" }}>
                      R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                        className="w-6 h-6 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-white text-sm w-6 text-center" style={{ fontFamily: "'Oswald', sans-serif" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                        className="w-6 h-6 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    className="text-white/30 hover:text-red-500 transition-colors self-start"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-white/5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-white/60 tracking-widest text-sm" style={{ fontFamily: "'Oswald', sans-serif" }}>
                  TOTAL
                </span>
                <span className="text-white text-2xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  R$ {cartTotal.toFixed(2).replace(".", ",")}
                </span>
              </div>
              <button
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white py-4 tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
              >
                <MessageCircle size={20} />
                FINALIZAR PELO WHATSAPP
              </button>
              <p className="text-white/30 text-xs text-center mt-3" style={{ fontFamily: "'Crimson Pro', serif" }}>
                Você será redirecionado para o WhatsApp para finalizar o pedido
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90" onClick={() => { setSelectedProduct(null); setSelectedSize(""); }} />
          <div className="relative bg-[#0d0d0d] border border-white/10 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => { setSelectedProduct(null); setSelectedSize(""); }}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors z-10"
            >
              <X size={24} />
            </button>
            <div className="grid md:grid-cols-2">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full aspect-square object-cover" />
              <div className="p-8">
                <div
                  className="text-red-500 text-xs tracking-widest uppercase mb-2"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                >
                  {selectedProduct.category}
                </div>
                <h3
                  className="text-white text-2xl mb-3 leading-tight"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
                >
                  {selectedProduct.name}
                </h3>
                <p
                  className="text-white/60 text-sm leading-relaxed mb-6"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {selectedProduct.description}
                </p>
                <div
                  className="text-white text-3xl mb-6"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  R$ {selectedProduct.price.toFixed(2).replace(".", ",")}
                </div>

                {selectedProduct.sizes && (
                  <div className="mb-6">
                    <div
                      className="text-white/40 text-xs tracking-widest uppercase mb-3"
                      style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                      Tamanho
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1.5 text-xs border transition-all duration-200 ${
                            selectedSize === size
                              ? "border-red-500 bg-red-500/10 text-white"
                              : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                          }`}
                          style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    if (selectedProduct.sizes && !selectedSize) {
                      toast.error("Selecione um tamanho", {
                        style: { background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", color: "white" },
                      });
                      return;
                    }
                    addToCart(selectedProduct, selectedSize || undefined);
                  }}
                  className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white py-4 tracking-widest uppercase transition-all duration-300"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  <ShoppingCart size={18} />
                  ADICIONAR AO CARRINHO
                </button>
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
              Produtos Oficiais
            </div>
            <h1
              className="text-white mb-4"
              style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 10vw, 7rem)", lineHeight: 1 }}
            >
              LOJA
              <br />
              <span className="gold-shimmer" style={{ display: "inline-block" }}>IRON SKULL</span>
            </h1>
            <p
              className="text-white/60 text-xl max-w-2xl leading-relaxed"
              style={{ fontFamily: "'Crimson Pro', serif" }}
            >
              Cada produto carrega a essência do guerreiro. Personalizados com a marca que representa excelência, disciplina e conquista.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter + Cart Button */}
      <div className="sticky top-16 lg:top-20 z-40 bg-black/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex overflow-x-auto gap-2">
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
          <button
            onClick={() => setCartOpen(true)}
            className="flex-shrink-0 flex items-center gap-2 border border-white/10 hover:border-red-500/50 px-4 py-2 text-white/70 hover:text-white transition-all duration-200 relative"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full" style={{ fontFamily: "'Oswald', sans-serif" }}>
                {cartCount}
              </span>
            )}
            <span className="hidden sm:inline text-xs tracking-widest" style={{ fontFamily: "'Oswald', sans-serif" }}>
              CARRINHO
            </span>
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div
          ref={productsSection.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${productsSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card border border-white/5 bg-white/[0.02] overflow-hidden group cursor-pointer"
              onClick={() => { setSelectedProduct(product); setSelectedSize(""); }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {product.badge && (
                  <div
                    className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 tracking-widest"
                    style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                  >
                    {product.badge}
                  </div>
                )}

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div
                    className="bg-white text-black px-6 py-3 text-xs tracking-widest uppercase"
                    style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600 }}
                  >
                    VER PRODUTO
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div
                  className="text-red-500 text-xs tracking-widest uppercase mb-1"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 300 }}
                >
                  {product.category}
                </div>
                <h3
                  className="text-white text-lg leading-tight mb-2"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-white/40 text-sm leading-relaxed mb-4 line-clamp-2"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-white text-2xl"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    R$ {product.price.toFixed(2).replace(".", ",")}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (product.sizes) {
                        setSelectedProduct(product);
                        setSelectedSize("");
                      } else {
                        addToCart(product);
                      }
                    }}
                    className="w-10 h-10 bg-red-600 hover:bg-red-500 flex items-center justify-center text-white transition-colors"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: <Shield size={24} />, title: "Qualidade Garantida", text: "Todos os produtos são personalizados com materiais premium" },
              { icon: <Tag size={24} />, title: "Preço Justo", text: "Produtos exclusivos com o melhor custo-benefício do mercado" },
              { icon: <MessageCircle size={24} />, title: "Atendimento Direto", text: "Pedidos e dúvidas via WhatsApp com atendimento personalizado" },
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="text-red-500">{badge.icon}</div>
                <div
                  className="text-white text-lg tracking-wider"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  {badge.title}
                </div>
                <p
                  className="text-white/40 text-sm"
                  style={{ fontFamily: "'Crimson Pro', serif" }}
                >
                  {badge.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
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
            PEDIDOS PERSONALIZADOS?
          </h2>
          <p
            className="text-white/60 text-lg mb-8"
            style={{ fontFamily: "'Crimson Pro', serif" }}
          >
            Quer personalizar com seu nome, número ou criar um produto exclusivo para sua equipe? Entre em contato diretamente.
          </p>
          <a
            href="https://wa.me/5512982336005"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] group"
            style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
          >
            <MessageCircle size={20} />
            FALAR NO WHATSAPP
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

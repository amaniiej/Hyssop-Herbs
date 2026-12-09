import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  category: string;
  price: string;
  description: string;
  image: string;
  amharic?: string;
  scientific?: string;
}

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const navigate = useNavigate();
  const savedScrollY = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (selectedProduct) {
      savedScrollY.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedScrollY.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo({ top: savedScrollY.current, behavior: "instant" as ScrollBehavior });
    }
    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  const products: Product[] = [
    { id: 1, title: "Soursop Leaves",    category: "Medicinal Herbs", price: "$12.00", image: "/images/herb-face-mask.webp",      scientific: "Annona muricata", description: "Soursop leaves are traditionally used in herbal medicine for their potential health benefits, including promoting relaxation, supporting the immune system, and aiding digestion." },
    { id: 2, title: "Passion Flower",    category: "Medicinal Herbs", price: "$12.00", image: "/images/passion-flower.webp",       scientific: "Passiflora incarnata", description: "A fast-growing vine known for exotic blooms used historically for relaxation and sleep support, attracting pollinators with its distinctive corona of filaments." },
    { id: 3, title: "Calendula Flower",  category: "Medicinal Herbs", price: "$12.00", image: "/images/Calendula-flower.webp",     scientific: "Calendula officinalis", description: "Organic yellow to bright orange blooms valued for skin-soothing, anti-inflammatory properties. Infused into oils for balms or steeped into tea to support cellular restoration." },
    { id: 4, title: "Women's Cleansing", category: "Medicinal Herbs", price: "$11.00", image: "/images/WOMENs CLEANSING.webp",     description: "A deeply restorative and gentle blend crafted specifically for women's holistic wellness. Formulated to support natural cleansing, hormonal balance, and inner vitality." },
  ];

  // 2× duplication is enough for a seamless loop (was 4×, halves composited layer count)
  const scrollItems = [...products, ...products];

  const modal = selectedProduct ? createPortal(
    <div
      className="fixed inset-0 z-9999 flex items-center justify-center bg-black/85 backdrop-blur-xl animate-fadeIn px-4"
      style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
      onClick={() => setSelectedProduct(null)}
    >
      <div
        className="relative w-full max-w-5xl bg-[#061411]/80 backdrop-blur-[60px] border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
        style={{ boxShadow: "0 0 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.07)" }}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={() => setSelectedProduct(null)}
          className="absolute top-6 right-6 z-30 bg-white/5 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center text-white/40 hover:text-white border border-white/10 transition-all cursor-pointer">
          ✕
        </button>
        <div className="md:w-5/12 h-56 md:h-auto relative shrink-0">
          <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.title} />
          <div className="absolute inset-0 bg-linear-to-r from-transparent to-[#0b1f1a]/40" />
        </div>
        <div className="relative z-10 md:w-7/12 p-10 md:p-14 flex flex-col justify-between">
          <div className="mb-8">
            <span className="text-green-400 text-[10px] tracking-[0.5em] uppercase mb-2 block font-black">{selectedProduct.category}</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-3 text-white leading-tight">{selectedProduct.title}</h2>
            {selectedProduct.scientific && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-green-500/10 border border-green-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400/80 shrink-0" />
                <span className="text-green-300/90 text-xs italic tracking-wide">{selectedProduct.scientific}</span>
              </div>
            )}
            <div className="h-px w-12 bg-green-500/40 mb-8" />
            <p className="text-gray-300 leading-relaxed font-light text-base italic">{selectedProduct.description}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => navigate("/shop")}
              className="flex-1 py-4 bg-[#C6FF1A] text-[#0b1f1a] font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-[#d4ff4d] transition-all cursor-pointer shadow-lg">
              Add to Sanctuary
            </button>
            <button onClick={() => setSelectedProduct(null)}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <>
      <section ref={sectionRef} id="products" className="relative py-20 bg-[#EEE4D0] overflow-hidden">

        {/* Subtle background glows */}
        <div className="absolute top-[-10%] right-[-10%] w-150 h-150 bg-green-500/8 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-125 h-125 bg-emerald-600/6 blur-[110px] rounded-full pointer-events-none" />

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-12 px-6">
            <span className="text-[10px] tracking-[0.6em] uppercase text-amber-500 font-black block mb-4">Botanical Apothecary</span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#0b1f1a]">
              Nature's <span className="text-green-600 italic font-light">Pharmacy</span>
            </h2>
          </div>

          {/* ── MARQUEE ── */}
          <div className="relative flex overflow-hidden">
            <div className="flex animate-products-marquee hover-parent py-6" style={{ willChange: "transform" }}>
              {scrollItems.map((product, idx) => (
                <div
                  key={idx}
                  className="product-card relative shrink-0 mx-3 cursor-pointer group"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div
                    className="relative overflow-hidden rounded-[22px] transition-all duration-500 group-hover:shadow-[0_16px_32px_rgba(27,68,51,0.25)]"
                    style={{
                      width: "220px",
                      height: "280px",
                      background: "linear-gradient(145deg, #1c4d3b 0%, #123326 100%)",
                      border: "1px solid rgba(34,197,94,0.15)"
                    }}
                  >
                    <div className="relative h-[58%] w-full overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-[#123326] via-[#123326]/50 to-transparent" />
                    </div>
                    <div className="px-4 py-3">
                      <h3 className="text-sm font-serif text-white mb-1 group-hover:text-[#C6FF1A] transition-colors line-clamp-1">{product.title}</h3>
                      <p className="text-gray-500 text-[7px] tracking-[0.3em] uppercase mb-2">{product.category}</p>
                      {product.scientific && (
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-2 rounded-full bg-green-500/10 border border-green-500/25">
                          <span className="w-1 h-1 rounded-full bg-green-400/80 shrink-0" />
                          <span className="text-[8px] italic text-green-300/90 tracking-wide truncate">{product.scientific}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-end">
                        <div className="w-6 h-6 rounded-full bg-[#C6FF1A]/10 border border-[#C6FF1A]/30 flex items-center justify-center text-[#C6FF1A] group-hover:bg-[#C6FF1A] group-hover:text-[#1B4433] transition-all duration-300">
                          <span className="text-[10px]">→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Browse button */}
          <div className="mt-10 text-center px-6">
            <button
              onClick={() => navigate("/shop")}
              className="flex items-center gap-2 px-7 py-3.5 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-sm rounded-full cursor-pointer transition-all duration-300 hover:bg-[#d4ff4d] active:scale-95 shadow-[0_0_25px_rgba(198,255,26,0.35)] mx-auto"
            >
              Browse Full Catalog
              <span className="text-[#0b1f1a]/60">→</span>
            </button>
          </div>
        </div>
      </section>

      {modal}

      <style>{`
        @keyframes products-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-products-marquee {
          animation: products-marquee 28s linear infinite;
        }
        .animate-products-marquee:hover {
          animation-play-state: paused;
        }
        .hover-parent:hover .product-card:not(:hover) {
          /* blur removed — was lagging the whole page; opacity+scale is cheap */
          transform: scale(0.96);
          opacity: 0.6;
          transition: transform 300ms ease, opacity 300ms ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to   { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
      `}</style>
    </>
  );
}

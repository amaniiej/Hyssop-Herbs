import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { productSlug } from "../lib/slugs";
import productsData from "../data/products.json";

interface Product {
  id: number;
  image: string;
  title: string;
  amharic?: string;
  scientific?: string;
  category?: string;
  price: string;
  priceEtb?: number;
  description: string;
}

const SITE_URL = "https://hyssopherbs.com";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const product = useMemo(
    () => (productsData as Product[]).find(p => productSlug(p.title) === slug),
    [slug]
  );

  const related = useMemo(() => {
    if (!product) return [];
    const others = (productsData as Product[]).filter(p => p.id !== product.id);
    return others.slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0b1f1a] text-[#EEE4D0]">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 gap-6 text-center px-6">
          <p className="text-2xl font-serif italic text-white/40">This herb was not found in the garden.</p>
          <Link to="/shop"
            className="px-7 py-3.5 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-sm rounded-full hover:bg-[#d4ff4d] transition-all">
            Browse the Full Catalog →
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Structured description: first line = intro, • = benefit bullets
  const lines = product.description.split("\n").filter(Boolean);
  const intro = lines[0];
  const bullets = lines.filter(l => l.startsWith("•")).map(l => l.replace(/^•\s*/, ""));

  const url = `${SITE_URL}/product/${slug}`;
  const seoTitle = `Buy Organic ${product.title}${product.amharic ? ` (${product.amharic})` : ""} Online | Hyssop Herbs & Wellness`;
  const seoDescription = `${intro} Order 100% organic ${product.title.toLowerCase()} from Hyssop Herbs & Wellness — shipped to the USA and Canada.`;

  const whatsappNumber = (import.meta.env.VITE_MERCHANT_WHATSAPP ?? "12147567361").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Hyssop Herbs! I would like to order: ${product.title}${product.amharic ? ` (${product.amharic})` : ""}.`
  )}`;

  return (
    <div className="bg-[#0b1f1a] text-[#EEE4D0] min-h-screen">
      <SEO
        title={seoTitle}
        description={seoDescription}
        url={url}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          alternateName: product.amharic,
          description: product.description.replace(/\n/g, " "),
          image: `${SITE_URL}${product.image}`,
          category: "Organic Herbs",
          brand: { "@type": "Brand", name: "Hyssop Herbs & Wellness" },
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "USD",
            price: product.price.replace(/[^0-9.]/g, ""),
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: "Hyssop Herbs & Wellness" },
          },
        }}
      />
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 pt-8 text-[10px] uppercase tracking-[0.3em] text-[#EEE4D0]/40">
        <Link to="/" className="hover:text-[#C6FF1A] transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-[#C6FF1A] transition-colors">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-[#EEE4D0]/60">{product.title}</span>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-10 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* Image */}
          <div className="relative rounded-[35px] overflow-hidden"
            style={{ background: "linear-gradient(145deg, #1c4d3b 0%, #123326 100%)", border: "1px solid rgba(34,197,94,0.15)" }}>
            <img src={product.image} alt={`${product.title} — organic Ethiopian herb from Hyssop Herbs & Wellness`}
              className="w-full aspect-square object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#0b1f1a]/60 to-transparent" />
          </div>

          {/* Content */}
          <div>
            <span className="text-green-400 text-[10px] tracking-[0.5em] uppercase mb-3 block font-black">
              {product.category ?? "Medicinal Herbs"}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">{product.title}</h1>
            {product.amharic && (
              <p className="text-3xl md:text-4xl font-serif text-green-300/90 leading-tight mt-1">{product.amharic}</p>
            )}
            {product.scientific && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mt-4 rounded-full bg-green-500/8 border border-green-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400/80 shrink-0" />
                <span className="text-green-300/90 text-xs italic tracking-wide">{product.scientific}</span>
              </div>
            )}

            <div className="h-px w-10 bg-green-500/30 mt-6 mb-6" />

            <p className="text-gray-100/90 leading-[1.7] font-semibold text-[15px]">{intro}</p>

            {bullets.length > 0 && (
              <div className="mt-8">
                <p className="text-[9px] uppercase tracking-[0.35em] text-amber-400/70 font-black mb-4">Wellness Benefits</p>
                <ul className="space-y-3">
                  {bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-[
                      3px] w-4 h-4 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center shrink-0">
                        <span className="text-green-400 text-[8px]">✦</span>
                      </span>
                      <span className="text-gray-100/85 text-sm leading-[1.6] font-semibold">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                className="flex-1 py-3.5 rounded-2xl text-white font-black text-[10px] uppercase tracking-[0.2em] text-center transition-all"
                style={{ background: "rgba(34,197,94,0.22)", border: "1px solid rgba(52,211,153,0.3)", boxShadow: "inset 0 0 12px rgba(74,222,128,0.2)" }}>
                Order on WhatsApp →
              </a>
              <Link to="/shop"
                className="flex-1 py-3.5 rounded-2xl text-green-400 font-black text-[10px] uppercase tracking-[0.2em] text-center transition-all"
                style={{ border: "1px solid rgba(52,211,153,0.25)", background: "rgba(52,211,153,0.06)" }}>
                Browse Full Catalog
              </Link>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-8">More from the <span className="italic text-[#C6FF1A]">Garden</span></h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {related.map(r => (
              <Link key={r.id} to={`/product/${productSlug(r.title)}`} className="group">
                <div className="rounded-3xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_16px_32px_rgba(27,68,51,0.4)]"
                  style={{ background: "linear-gradient(145deg, #1c4d3b 0%, #123326 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="h-36 w-full overflow-hidden">
                    <img src={r.image} alt={r.title} loading="lazy"
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
                  </div>
                  <div className="px-4 py-3">
                    <h3 className="text-sm font-serif text-white truncate group-hover:text-[#C6FF1A] transition-colors">{r.title}</h3>
                    {r.amharic && <p className="text-sm font-serif text-green-300/90 truncate">{r.amharic}</p>}
                    {r.scientific && <p className="text-[9px] italic text-gray-400/70 truncate">{r.scientific}</p>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate   = useNavigate();

  // ─── UPDATED SERVICES WITH TRANSLATIONS ───
  const services = [
    { name: "100% Organic የሆኑ ኸርቦች", en: "100% Organic Herbs", accent: "emerald", large: true  },
    { name: "ለጉበት", en: "Liver Health", accent: "green", large: false },
    { name: "ለስኳር", en: "Blood Sugar", accent: "teal", large: false },
    { name: "ለደም ግፊት", en: "Hypertension", accent: "teal", large: false },
    { name: "ለአንጀት", en: "Gut Health", accent: "emerald", large: true  },
    { name: "ለእንቅልፍ ማጣት", en: "Insomnia Relief", accent: "indigo", large: false },
    { name: "ለጭንቀት", en: "Anxiety & Stress", accent: "indigo", large: false },
    { name: "ለምጥ", en: "Labor Support", accent: "amber", large: false },
    { name: "ለፔሬድ", en: "Menstrual Care", accent: "rose", large: false },
    { name: "ያለ እድሜ ለማረጥ", en: "Early Menopause", accent: "emerald", large: true  },
    { name: "ለመፀነስ ችግር", en: "Fertility Support", accent: "amber", large: false },
    { name: "ለማንኛውንም አይነት ሆርሞን ችግር", en: "Hormonal Balance", accent: "green", large: false },
    { name: "በባለሞያ የሚታገዙ ምክሮች", en: "Expert Guidance", accent: "teal", large: false },
  ];

  const accentMap: Record<string, { border: string; glow: string; dot: string }> = {
    emerald: { border: "rgba(52,211,153,0.30)",  glow: "rgba(52,211,153,0.08)",  dot: "#34d399" },
    green:   { border: "rgba(74,222,128,0.25)",  glow: "rgba(74,222,128,0.07)",  dot: "#4ade80" },
    teal:    { border: "rgba(45,212,191,0.25)",  glow: "rgba(45,212,191,0.07)",  dot: "#2dd4bf" },
    indigo:  { border: "rgba(129,140,248,0.20)", glow: "rgba(129,140,248,0.06)", dot: "#818cf8" },
    amber:   { border: "rgba(251,191,36,0.22)",  glow: "rgba(251,191,36,0.06)",  dot: "#fbbf24" },
    rose:    { border: "rgba(251,113,133,0.20)", glow: "rgba(251,113,133,0.06)", dot: "#fb7185" },
  };

  const handleBookCall = () => {
    window.location.href = "https://book.stripe.com/test_28E5kw2mIgaafi51Vr8Zq00";
  };

  return (
    <section id="services" className="relative overflow-hidden flex flex-col justify-center bg-[#EEE4D0]">
      {/* Seam Fades */}
      <div className="absolute top-0 left-0 right-0 h-36 pointer-events-none z-20"
        style={{ background: "linear-gradient(to bottom, #EEE4D0 0%, transparent 100%)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-36 pointer-events-none z-20"
        style={{ background: "linear-gradient(to top, #EEE4D0 0%, transparent 100%)" }} />

      {/* ─── HERO IMAGE BLOCK ─── */}
      <div className="relative w-full z-10">
        <img src="/images/hyssop_shapes.png" className="w-full h-auto block" style={{ filter: "brightness(0.35) saturate(0.65) sepia(0.18)" }} alt="Hyssop shapes" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: "rgba(11,31,26,0.35)", mixBlendMode: "multiply" }} />
          <div className="absolute top-0 left-0 right-0 h-1/4" style={{ background: "linear-gradient(to top, transparent, #0b1f1a)" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at center, transparent 45%, #0b1f1a 100%)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-[12%]" style={{ background: "linear-gradient(to bottom, transparent, #0b1f1a)" }} />
        </div>
      </div>

      {/* Sacred Rituals Label */}
      <div className="relative z-30 flex justify-center" style={{ marginTop: "-2.5rem" }}>
        <div className="flex items-center gap-3">
          <div className="h-px w-12 bg-linear-to-r from-transparent via-amber-400" />
          <span className="font-black tracking-[0.6em] uppercase text-[#fde68a]" style={{ fontSize: "12px", textShadow: "0 0 15px rgba(251,191,36,0.8)" }}>
            Sacred Rituals
          </span>
          <div className="h-px w-12 bg-linear-to-l from-transparent via-amber-400" />
        </div>
      </div>

      <div ref={undefined} className="relative px-4 pt-16 pb-28 flex flex-col justify-center z-10">

        {/* Static ambient glow — no canvas, no RAF */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-green-500/8 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-yellow-400/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-serif text-[#0b1f1a]] mb-5 leading-tight">
              Healing <em className="text-green-800 italic">Offerings</em>
            </h2>
            <p className="text-[#0b1f1a] text-sm md:text-base font-semibold max-w-xl mx-auto italic leading-relaxed">
              በ Hyssop herbs & wellness የምንሰጣቸው አገልግሎቶች
            </p>
          </div>

          {/* Bubble Cloud - Updated for Dual Language with Visible White Background Design */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-6 md:gap-y-10 w-full mb-24">
          {services.map((svc, i) => {
          const ac = accentMap[svc.accent];
          return (
          <div key={i} className="group relative cursor-default" style={{ animation: `pill-float ${11 + (i % 6)}s ease-in-out infinite`, animationDelay: `${i * 0.35}s` }}>
          {/* Outer halo glow - stronger on white */}
          <div className="absolute inset-0 rounded-full pointer-events-none" style={{ border: `2px solid ${ac.border}`, animation: `halo-breathe ${7 + (i % 4)}s ease-in-out infinite`, animationDelay: `${i * 0.5}s`, transform: "scale(1.22)", filter: "blur(2px)", opacity: 0.6 }} />

          {/* Main bubble - dark gradient for white background visibility */}
          <div className="relative flex flex-col items-center gap-1 rounded-full backdrop-blur-xl transition-all duration-700 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(0,0,0,0.4)] border border-white/10"
          style={{ 
            padding: svc.large ? "14px 36px" : "12px 28px", 
            background: `linear-gradient(145deg, rgba(11,31,26,0.95) 0%, rgba(11,31,26,0.85) 100%)`,
            boxShadow: `0 8px 32px ${ac.dot}20, inset 0 0 20px rgba(0,0,0,0.4)`
          }}
          >
          {/* Gradient border - top fade, visible on dark */}
          <div className="absolute inset-0 p-px opacity-30 group-hover:opacity-100 transition-opacity duration-500"
          style={{
          background: `linear-gradient(180deg, ${ac.dot} 0%, transparent 100%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor'
          }}
          />

          {/* Inner glow - green accent for depth */}
          <div className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle at 30% 30%, rgba(74,222,128,0.15) 0%, transparent 60%)`,
            opacity: 0.4,
            transition: 'opacity 500ms',
          }}
          />

          {/* Amharic Text - Dark background, visible white text */}
          <span className="font-serif text-white group-hover:text-white/95 whitespace-nowrap tracking-wide transition-colors duration-500 text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" 
          style={{ fontSize: svc.large ? "18px" : "15px", fontWeight: 600 }}>
          {svc.name}
          </span>

          {/* English Translation - Darker, more visible on white background */}
          <span className="uppercase font-black tracking-[0.2em] text-green-400 group-hover:text-green-300 transition-colors duration-500 text-[9px] md:text-[10px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" 
          style={{ letterSpacing: '0.2em' }}>
          {svc.en}
          </span>
          </div>

          {/* Hover glow effect - stronger on white */}
          <div className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            boxShadow: `0 0 40px ${ac.dot}40, 0 0 80px ${ac.dot}20`,
            transform: 'scale(1.1)',
          }}
          />
          </div>
          );
          })}
          </div>

          {/* ─── CTA BUTTONS ─── */}
          <div className="flex flex-col items-center gap-8 mt-10">
            <p className="text-gray-500 text-[11px] tracking-[0.3em] uppercase font-black">Begin your restoration</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => navigate('/shop')}
                className="flex items-center gap-2 px-7 py-3.5 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-sm rounded-full cursor-pointer transition-all duration-300 hover:bg-[#d4ff4d] active:scale-95 shadow-[0_0_25px_rgba(198,255,26,0.35)]"
              >
                Shop Now
                <span className="text-[#0b1f1a]/60">→</span>
              </button>
              <button
                onClick={handleBookCall}
                className="flex items-center gap-2 px-7 py-3.5 bg-transparent text-white font-bold text-sm rounded-full cursor-pointer border border-white/25 transition-all duration-300 hover:border-[#C6FF1A]/50 hover:text-[#C6FF1A] active:scale-95"
              >
                Book A Consultation Call
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pill-float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes halo-breathe { 0%, 100% { opacity: 0.5; transform: scale(1.2); } 50% { opacity: 0; transform: scale(1.5); } }
      `}</style>
    </section>
  );
}
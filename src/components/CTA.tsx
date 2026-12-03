import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function CTA() {
  const navigate = useNavigate();
  const sealRef = useRef<HTMLDivElement>(null);

  // Rotate the "Seal" based on scroll — direct DOM update, no re-render per frame
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (sealRef.current) {
            sealRef.current.style.transform = `rotate(${window.scrollY * 0.2}deg)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative py-32 px-6 bg-[#0b1f1a] overflow-hidden">
      
      {/* --- CINEMATIC IMAGE BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 brightness-[0.4] grayscale-20"
          style={{ backgroundImage: "url('/images/hero-img.webp')" }}
        />
        {/* Subtle Vignette to blend edges */}
        <div className="absolute inset-0 bg-linear-to-b from-[#0b1f1a] via-transparent to-[#0b1f1a]" />
      </div>

      {/* --- SURPRISE GRAPHIC: GIANT HOLLOW TYPOGRAPHY --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-10">
        <h2 
          className="text-[20vw] font-black leading-none opacity-[0.04] uppercase tracking-tighter"
          style={{ 
            WebkitTextStroke: "2px white", 
            color: "transparent",
            transform: 'rotate(-5deg)'
          }}
        >
          Transform
        </h2>
      </div>

      {/* --- CINEMATIC LIGHTING --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-100 bg-green-500/10 blur-[160px] rounded-full pointer-events-none z-10" />

      <div className="relative z-20 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        
        {/* Left Side: Bold Statement */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
            <span className="w-12 h-px bg-amber-400/50"></span>
            <span className="text-amber-400 text-xs tracking-[0.5em] uppercase font-bold">Your Sanctuary Awaits</span>
          </div>
          
          <h3 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8">
            Ready to Begin <br />
            <span className="italic">Your Sacred Return?</span>
          </h3>
          
          <p className="text-gray-100 text-lg md:text-xl max-w-lg mb-10 font-light leading-relaxed">
            ከዘመናዊው ሕይወት ጫጫታ ፈቀቅ ይበሉና የምድርን የፈውስ ጥበብ መልሰው ያግኙ። ወደ ጤና የሚወስደው ጉዞዎ በአንድ ዉሳኔ ብቻ ይጀምራል።
          </p>

          {/* THE BUTTON */}
          <button 
            onClick={() => navigate('/shop')}
            className="flex items-center gap-2 px-7 py-3.5 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-sm rounded-full cursor-pointer transition-all duration-300 hover:bg-[#d4ff4d] active:scale-95 shadow-[0_0_25px_rgba(198,255,26,0.35)]"
          >
            Enter The Shop
            <span className="text-[#0b1f1a]/60">→</span>
          </button>
        </div>

        {/* Right Side: THE ROTATING SEAL */}
        <div className="relative flex-1 flex justify-center items-center">
          
          <div 
            ref={sealRef}
            className="w-64 h-64 md:w-80 md:h-80 relative flex items-center justify-center"
            style={{ willChange: "transform" }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text className="text-[7.5px] uppercase tracking-[0.6em] fill-white/30 font-bold">
                <textPath xlinkHref="#circlePath">
                  • SACRED • ORGANIC • POTENT • REMEMBERED • 
                </textPath>
              </text>
            </svg>
          </div>

          <div className="absolute w-24 h-24 md:w-32 md:h-32 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center">
            <span className="text-4xl md:text-5xl">@</span>
            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-green-500/20 to-transparent animate-pulse" />
          </div>
          
        </div>

      </div>

      {/* Background grain removed — was external fetch at 3% opacity */}

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(200%); }
        }
        .animate-shimmer {
          animation: shimmer 2.5s infinite;
        }
      `}</style>
    </section>
  );
}
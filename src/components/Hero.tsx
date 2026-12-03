import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  const handleBookCall = () => {
    window.location.href = "https://book.stripe.com/test_28E5kw2mIgaafi51Vr8Zq00";
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden bg-[#0b1f1a]"
    >
      {/* ── BACKGROUND IMAGE — 60% zoom, woman centered ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-img.webp"
          alt=""
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="sync"
          style={{
            objectPosition: "center center",
            transform: "scale(0.976)",
            transformOrigin: "center center",
            filter: "blur(2px)",
          }}
        />

        {/* Left edge blends into green */}
        <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#0b1f1a] to-transparent" />

        {/* Right edge blends into green */}
        <div className="absolute inset-y-0 right-0 w-2/5 bg-gradient-to-l from-[#0b1f1a] to-transparent" />

        {/* Top edge */}
        <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-[#0b1f1a] to-transparent" />

        {/* Bottom edge into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0b1f1a] to-transparent" />

        {/* Dark veil for text readability */}
        <div className="absolute inset-0 bg-[#0b1f1a]/35" />
      </div>

      {/* ── CONTENT — bottom-left anchored ── */}
      <div className="relative z-10 flex flex-col justify-end min-h-screen pb-20 px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="max-w-xl">

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-5">
            <span className="text-[#C6FF1A]">"ፈውስ ከተፈጥሮ</span><br />
            <span className="text-[#C6FF1A]">ይጀምራል"</span>
          </h1>

          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-8 max-w-md">
            የሰውነትዎን ተፈጥሯዊ ሚዛን ለመመለስ በጥንቃቄ የተዘጋጁትን
            በእጅ የተሰሩ ኦርጋኒክ መድኃኒቶቻችንን ያግኙ።
          </p>

          <div className="flex flex-wrap gap-4 items-center">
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
              Book A Call
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

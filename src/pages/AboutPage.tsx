import { useState, useRef, useEffect } from "react";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaPlay, FaTimes, FaLeaf } from "react-icons/fa";

export default function AboutPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const [galleryInView, setGalleryInView] = useState(false);

  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setGalleryInView(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const videos = [
    { id: "rU7OvA_9w2o", title: "Healing Herbs" },
    { id: "9VCEMOSgVjg", title: "Ancient Prep" },
    { id: "4mkrjkLPAWM", title: "Natural Living" },
    { id: "TS84BjUzNCM", title: "Herbal Wisdom" },
    { id: "IJK0TjlllOY", title: "Sacred Rituals" },
  ];
  const scrollVideos = [...videos, ...videos];

  const journey = [
    { num: "01", title: "Ethiopia: Administration & Marketing", desc: "Started her career as an administrator at Modern Society International Company. Graduated in Marketing Management." },
    { num: "02", title: "Ethiopian Airlines", desc: "Worked four years as a flight attendant — discipline, global exposure, and service." },
    { num: "03", title: "United States: A Change of Direction", desc: "After moving to the USA with her family, her son's health journey, together with her own health experiences, inspired her to turn toward herbal medicine, nutrition, and natural wellness." },
    { num: "04", title: "A Personal Turning Point", desc: "Her son's health experiences showed her the role nutrition and holistic approaches play in well-being, inspiring her shift to herbal medicine." },
    { num: "05", title: "Today", desc: "A Certified Herbalist and Nutritional Coach with 7 years of practice in the USA and Ethiopia. Now studying Integrative Medicine." },
  ];

  const pillars = [
    { title: "Education First", desc: "Clear, honest guidance so people understand what they are choosing and why." },
    { title: "Tradition Meets Evidence", desc: "Traditional herbal knowledge paired with evidence-informed approaches." },
    { title: "Responsible Practice", desc: "Herbal use that respects safety, quality, and each person's individual circumstances." },
    { title: "Whole-Person Wellness", desc: "Nutrition, lifestyle, and herbs working together to support overall well-being." },
  ];

  const testimonials = [
    { text: "I went over six months without my period due to an irregular cycle. After using Addis's herbal products, my period finally returned. I'm so happy and grateful. Thank you, Addis!", condition: "Hormonal Balance" },
    { text: "I had gallstones and couldn't get comfortable in any way for a long time. After I tried your herbs I felt real relief in one month. Thank you, Addis!", condition: "Liver Support" },
    { text: "My hot flashes kept coming and going, and they were painful. Within a week I felt relief, and within two weeks I had total relief. You worked magic for me, Addis!", condition: "Women's Wellness" },
    { text: "For a long time, people asked when my baby was due — but I wasn't pregnant, just painfully bloated. Nothing helped until the herb I got from you. Now I finally feel like myself.", condition: "Gut Health" },
  ];

  return (
    <div style={{ backgroundColor: "#1B4433" }} className="text-[#EEE4D0] min-h-screen font-sans overflow-x-hidden">
      <SEO
        title="Our Story & Herbalist | Hyssop Herbs & Wellness"
        description="Meet Addis Limenih, Certified Herbalist and founder of Hyssop Herbs & Wellness. 7 years of practice in the USA and Ethiopia, dedicated to holistic wellness education."
        url="https://hyssopherbs.com/about"
      />

      <Navbar />

      <main className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-28">

        {/* ── SECTION 1: HERO ── */}
        <section className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-[#C6FF1A]/40" />
              <span className="text-[10px] tracking-[0.5em] uppercase text-[#C6FF1A]/60 font-black">Our Founder</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight text-[#EEE4D0]">
              Rooted in <br />
              <span className="italic font-light text-[#EEE4D0]/60">tradition,</span><br />
              guided by <span style={{ WebkitTextStroke: "1px #C6FF1A", color: "transparent" }}>education.</span>
            </h1>
            <p className="text-[#EEE4D0]/60 text-lg leading-relaxed font-light max-w-lg">
              Hyssop Herbs & Wellness was founded after seven years of working with
              herbal remedies and natural wellness across the United States and Ethiopia.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              {["Certified Herbalist", "Nutritional Coach", "Integrative Health Student", "7 Years of Practice"].map((tag, i) => (
                <span key={i} className="px-4 py-1.5 rounded-full border border-[#EEE4D0]/15 text-[#EEE4D0]/50 text-[10px] uppercase tracking-widest font-black">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-2 rounded-[3rem] bg-[#C6FF1A]/10 blur-sm pointer-events-none" />
            <img
              src="/images/Addis-herb2.webp"
              className="relative w-full rounded-[3rem] shadow-2xl border border-[#C6FF1A]/15 object-cover"
              alt="Addis Limenih - Founder"
              style={{ maxHeight: "520px", objectPosition: "center top" }}
            />
          </div>
        </section>

        {/* ── SECTION 2: MISSION ── */}
        <section className="border-t border-[#EEE4D0]/8 pt-20">
          <div className="max-w-3xl">
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#EEE4D0]/30 font-black block mb-6">Our Mission</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#EEE4D0] leading-tight mb-6">
              To educate, empower, and support individuals and families in making
              informed health and wellness decisions.
            </h2>
            <p className="text-[#EEE4D0]/50 text-lg italic leading-relaxed">
              Through responsible herbal practices, nutrition, and holistic wellness education.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {pillars.map((p, i) => (
              <div key={i} className="p-6 rounded-2xl border border-[#EEE4D0]/8 bg-[#EEE4D0]/3 hover:border-[#C6FF1A]/30 transition-all duration-300">
                <div className="w-6 h-0.5 bg-[#C6FF1A]/50 mb-4" />
                <h4 className="text-[#EEE4D0] font-serif text-lg mb-2">{p.title}</h4>
                <p className="text-[#EEE4D0]/45 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="mt-16 p-8 rounded-2xl bg-[#EEE4D0]/5 border border-[#EEE4D0]/8">
            <p className="text-[#C6FF1A] text-2xl md:text-3xl font-serif italic leading-relaxed">
              "Healing Begins in Nature, a Gift from God."
            </p>
            <p className="text-[#EEE4D0]/30 text-[10px] uppercase tracking-widest mt-4 font-black">— Addis Limenih, Founder</p>
          </div>
        </section>

        {/* ── SECTION 3: THE JOURNEY ── */}
        <section className="border-t border-[#EEE4D0]/8 pt-20">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-2/5">
              <span className="text-[10px] tracking-[0.5em] uppercase text-[#EEE4D0]/30 font-black block mb-4">Background</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#EEE4D0] leading-tight mb-6">
                Built across <br />
                <span className="italic font-light text-[#EEE4D0]/50">industries,</span><br />
                focused on <span style={{ WebkitTextStroke: "0.5px #C6FF1A", color: "#EEE4D0" }}>wellness.</span>
              </h2>
              <p className="text-[#EEE4D0]/45 leading-relaxed">
                A career spanning administration, aviation, and health education — now
                fully dedicated to herbal medicine, nutrition, and natural wellness.
              </p>
              <div className="mt-8 relative">
                <div className="absolute -inset-1 rounded-4xl bg-[#C6FF1A]/8 blur-sm pointer-events-none" />
                <img
                  src="/images/Addis-herb.webp"
                  className="relative w-full rounded-4xl border border-[#C6FF1A]/15 object-cover shadow-xl"
                  alt="Addis Limenih"
                  style={{ maxHeight: "360px", objectPosition: "center top" }}
                />
              </div>
            </div>

            <div className="lg:w-3/5 space-y-0">
              {journey.map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#1B4433] border border-[#C6FF1A]/30 flex items-center justify-center text-[#C6FF1A] text-[11px] font-black shrink-0 group-hover:bg-[#C6FF1A] group-hover:text-[#1B4433] transition-all duration-300">
                      {step.num}
                    </div>
                    {i < journey.length - 1 && <div className="w-px flex-1 bg-[#EEE4D0]/8 mt-2" />}
                  </div>
                  <div className="pb-10">
                    <h4 className="text-[#EEE4D0] font-serif text-lg mb-2 group-hover:text-[#C6FF1A] transition-colors">{step.title}</h4>
                    <p className="text-[#EEE4D0]/45 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 4: TESTIMONIALS ── */}
        <section className="border-t border-[#EEE4D0]/8 pt-20">
          <div className="mb-12">
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#EEE4D0]/30 font-black block mb-4">Kind Words</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#EEE4D0] leading-tight">
              What customers <span className="italic font-light text-[#EEE4D0]/50">say.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-7 rounded-2xl border border-[#EEE4D0]/8 bg-[#EEE4D0]/3 hover:border-[#C6FF1A]/20 transition-all duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <FaLeaf className="text-[#C6FF1A] text-xs" />
                  <span className="text-[#C6FF1A]/60 text-[9px] uppercase tracking-widest font-black">{t.condition}</span>
                </div>
                <p className="text-[#EEE4D0]/70 text-sm leading-relaxed italic">"{t.text}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION 5: VIDEO GALLERY ── */}
        <section ref={galleryRef} className="border-t border-[#EEE4D0]/8 pt-20 overflow-hidden">
          <div className="mb-10">
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#EEE4D0]/30 font-black block mb-4">Tutorials & Wisdom</span>
            <h2 className="text-3xl font-serif italic text-[#EEE4D0]">The Botanical Gallery</h2>
          </div>

          <div className="relative flex overflow-hidden">
            <div className="flex animate-marquee-slow gap-5 py-3" style={{ willChange: "transform", animationPlayState: galleryInView ? "running" : "paused" }}>
              {scrollVideos.map((vid, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveVideo(vid.id)}
                  className="inline-block w-64 shrink-0 cursor-pointer relative overflow-hidden rounded-2xl border border-[#EEE4D0]/10 hover:border-[#C6FF1A]/40 transition-all duration-500"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                    className="w-full aspect-video object-cover opacity-70 hover:opacity-100 transition-opacity"
                    alt={vid.title}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#1B4433]/40">
                    <div className="w-10 h-10 rounded-full bg-[#C6FF1A] flex items-center justify-center shadow-[0_0_20px_rgba(198,255,26,0.4)]">
                      <FaPlay className="text-[#1B4433] text-xs ml-0.5" />
                    </div>
                  </div>
                  <div className="p-3 bg-[#1B4433]/80">
                    <p className="text-[10px] uppercase tracking-widest font-black text-[#C6FF1A]/70">{vid.title}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Edge fades */}
            <div className="absolute top-0 left-0 w-24 h-full bg-linear-to-r from-[#1B4433] to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-24 h-full bg-linear-to-l from-[#1B4433] to-transparent z-10 pointer-events-none" />
          </div>
        </section>

      </main>

      {/* Video modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-9999 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          onClick={() => setActiveVideo(null)}
        >
          <button className="absolute top-8 right-8 text-white text-3xl hover:rotate-90 transition-all cursor-pointer">
            <FaTimes />
          </button>
          <div
            className="w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              allow="autoplay"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <Footer />

      <style>{`
        @keyframes marquee-slow {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 35s linear infinite;
        }
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

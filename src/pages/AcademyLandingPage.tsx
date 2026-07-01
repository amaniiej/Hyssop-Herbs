import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaLock, FaLeaf, FaFlask, FaScroll, FaMicroscope, FaDownload } from "react-icons/fa";

const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL  ?? "";
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";
const supabase = (SUPABASE_URL && SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL")
  ? createClient(SUPABASE_URL, SUPABASE_ANON)
  : null;

const STRIPE_MASTERCLASS = "https://book.stripe.com/test_28E5kw2mIgaafi51Vr8Zq00";
const STRIPE_CONSULTATION = "https://book.stripe.com/test_28E5kw2mIgaafi51Vr8Zq00";

// ─── Herb data ────────────────────────────────────────────
const herbs = [
  { name: "Soursop Leaves",       latin: "Annona muricata",       benefit: "Cellular Restoration",  emoji: "🍃" },
  { name: "Moringa Leaf",         latin: "Moringa oleifera",       benefit: "Vital Nourishment",      emoji: "🌿" },
  { name: "Calendula Flower",     latin: "Calendula officinalis",  benefit: "Skin Restoration",       emoji: "🌼" },
  { name: "Passion Flower",       latin: "Passiflora incarnata",   benefit: "Nervous Calm",           emoji: "💜" },
  { name: "Myrrh Resin",          latin: "Commiphora myrrha",      benefit: "Sacred Protection",      emoji: "🪨" },
  { name: "Turmeric Root",        latin: "Curcuma longa",          benefit: "Systemic Healing",       emoji: "🟡" },
  { name: "Ashwagandha Root",     latin: "Withania somnifera",     benefit: "Adaptive Vitality",      emoji: "🌱" },
  { name: "Dandelion Root",       latin: "Taraxacum officinale",   benefit: "Liver Liberation",       emoji: "🌻" },
  { name: "Chaste Berry",         latin: "Vitex agnus-castus",     benefit: "Hormonal Harmony",       emoji: "🍇" },
  { name: "Guava Leaf",           latin: "Psidium guajava",        benefit: "Blood Sugar Balance",    emoji: "🍀" },
  { name: "Papaya Leaf",          latin: "Carica papaya",          benefit: "Digestive Power",        emoji: "🧃" },
  { name: "Hawthorn Leaf",        latin: "Crataegus monogyna",     benefit: "Heart Fortification",    emoji: "❤️" },
  { name: "Slippery Elm Bark",    latin: "Ulmus rubra",            benefit: "Gut Sanctuary",          emoji: "🪵" },
  { name: "Artemisia (Ariti)",    latin: "Artemisia absinthium",   benefit: "Deep Cleansing",         emoji: "🌾" },
  { name: "Essiac Blend",         latin: "Sacred 4-Herb Formula",  benefit: "Full-Body Detox",        emoji: "⚗️" },
];

// ─── Pillar data ──────────────────────────────────────────
const pillars = [
  { phase: "Phase 01", icon: <FaLeaf />,        title: "Botanical Identification & Sourcing",       desc: "Learn to identify authentic herbs by sight, scent, and texture. Understand ethical wild-sourcing, moon-cycle harvesting, and how to avoid adulterated products." },
  { phase: "Phase 02", icon: <FaFlask />,       title: "Herbal Energetics",                         desc: "Master the ancient Hot / Cold / Damp / Dry energetic classification system used across Ethiopian, Ayurvedic, and TCM traditions to match herbs to constitutions." },
  { phase: "Phase 03", icon: <FaScroll />,      title: "Traditional Infusion & Preparation",        desc: "Step-by-step preparation guides: sun-dried teas, cold infusions, oil macerations, tinctures, and traditional Ethiopian ritual preparations." },
  { phase: "Phase 04", icon: <FaMicroscope />,  title: "Modern Scientific Assays & Dosing",         desc: "Understand the active compounds, clinical studies, and evidence-based dosing protocols for each herb. Bridge ancient wisdom with modern pharmacognosy." },
  { phase: "Phase 05", icon: <FaDownload />,    title: "Downloadable Reference Cheat Sheets",       desc: "Every herb comes with a beautifully designed, printable PDF reference card summarising preparation, dosing, contraindications, and energetic profile." },
];

export default function AcademyLandingPage() {
  const navigate = useNavigate();
  const [isAuthed, setIsAuthed] = useState(false);
  const [isAmharic, setIsAmharic] = useState(() => localStorage.getItem("hyssop_lang") === "am");

  useEffect(() => {
    const handler = () => setIsAmharic(localStorage.getItem("hyssop_lang") === "am");
    window.addEventListener("languageChange", handler);
    return () => window.removeEventListener("languageChange", handler);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => setIsAuthed(!!session?.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setIsAuthed(!!s?.user));
    return () => subscription.unsubscribe();
  }, []);

  const t = {
    en: {
      badge: "15 Sacred Herbs Masterclass",
      heroTitle: "The 15 Sacred Herbs Masterclass",
      heroSub: "ወደ ቀደመው ተፈጥሯዊ ፈውስ ይመለሱ",
      heroDesc: "A beautifully structured digital sanctuary teaching you how to safely identify, prepare, and heal with the 15 most important, living herbs on earth.",
      enrollBtn: "Enroll in Masterclass — $149",
      dashBtn: "Go to Your Dashboard →",
      signinBtn: "Student Sign In →",
      curriculumTitle: "The Sacred Curriculum",
      curriculumSub: "15 herbs. 5 phases. One complete healing education.",
      lockedLabel: "Enrolled students only",
      consultTitle: "Private Herbalism Consultation",
      consultSub: "One session. Custom protocol. Life-changing clarity.",
      consultDesc: "Book a private 30-minute session directly with our certified herbalist. Walk away with a fully personalised herbal protocol built for your specific health goals — liver, hormones, gut, fertility, or immune.",
      consultBtn: "Book Private Consultation — $25",
      pillarsTitle: "5 Pillars of Mastery",
      pillarsSub: "Every phase is designed to take you from curious to confidently self-reliant.",
      ctaTitle: "Your Healing Journey Begins With One Decision",
      ctaSub: "ፈውስ ከውሳኔ ይጀምራል። ዛሬ ይጀምሩ።",
      ctaDesc: "Thousands of years of Ethiopian herbal wisdom, distilled into a single, beautiful, lifetime-access masterclass. The earth has always had the medicine — now you'll know exactly how to use it.",
      ctaEnroll: "Enroll Now — $149",
      ctaSignin: "Already Enrolled? Sign In",
    },
    am: {
      badge: "15 ቅዱስ ዕፅዋቶች ማስተርክላስ",
      heroTitle: "15 ቅዱስ ዕፅዋቶች ማስተርክላስ",
      heroSub: "Return to Ancient Natural Healing",
      heroDesc: "ከምድር ላይ ያሉትን 15 ቁልፍ ዕፅዋቶች እንዴት ማወቅ፣ ማዘጋጀት እና ለፈውስ መጠቀም እንደሚቻል የሚያስተምር ቆንጆ ዲጂታል ትምህርት ቤት።",
      enrollBtn: "ለማስተርክላሱ ይመዝገቡ — $149",
      dashBtn: "ወደ ዳሽቦርድዎ ይሂዱ →",
      signinBtn: "የተማሪ ምዝገባ →",
      curriculumTitle: "ቅዱስ ሥርዓተ ትምህርት",
      curriculumSub: "15 ዕፅዋቶች። 5 ደረጃዎች። አንድ ሙሉ የፈውስ ትምህርት።",
      lockedLabel: "ለተመዝጋቢ ተማሪዎች ብቻ",
      consultTitle: "የግል የዕፅዋት ምክር",
      consultSub: "አንድ ሴሽን። ብጁ ፕሮቶኮል። ህይወትን የሚቀይር ግልጽነት።",
      consultDesc: "ከምንሰጣቸው ምስክርነት ካለው ዕፅዋት ባለሙያ ጋር ቀጥታ 30 ደቂቃ የግል ሴሽን ያስይዙ። ለጉበት፣ ለሆርሞን፣ ለአንጀት፣ ለፍሬያማነት ወይም ለበሽታ ተከላካይ ፣ ሙሉ ብጁ ፕሮቶኮል ይዘው ይወጣሉ።",
      consultBtn: "የግል ምክር ያስይዙ — $25",
      pillarsTitle: "5 የብቃት ምሰሶዎች",
      pillarsSub: "እያንዳንዱ ደረጃ ከፍላጎት ወደ እርምጃ ይወስድዎታል።",
      ctaTitle: "ፈውስ ከውሳኔ ይጀምራል",
      ctaSub: "Your healing journey begins with one decision.",
      ctaDesc: "ለዘመናት የኖረ የኢትዮጵያ ዕፅዋት ጥበብ፣ ወደ አንድ ቆንጆ፣ ለዘለዓለም ተደራሽ ማስተርክላስ ተቀምሯል። ምድር ሁልጊዜ መድሃኒቱን ይዛ ትኖራለች — አሁን እርስዎ እሱን እንዴት መጠቀም እንዳለብዎ ያውቃሉ።",
      ctaEnroll: "አሁን ይመዝገቡ — $149",
      ctaSignin: "ተመዝግበዋል? ግቡ",
    },
  };
  const copy = isAmharic ? t.am : t.en;

  return (
    <div className="bg-[#0b1f1a] text-white font-sans overflow-x-hidden selection:bg-green-500/30">
      <SEO
        title="15 Sacred Herbs Masterclass | Hyssop Academy"
        description="Learn to safely identify, prepare and heal with the 15 most important herbs on earth. A digital herbal masterclass from Hyssop Herbs & Wellness."
        url="https://hyssopherb.com/academy"
      />
      <Navbar />

      {/* ── NAVBAR FADE ────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-linear-to-b from-[#0b1f1a] to-transparent z-0 pointer-events-none" />

      {/* ══════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 px-6 overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-15%] left-[-10%] w-175 h-175 bg-green-500/8 blur-[140px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-150 h-150 bg-amber-500/6 blur-[120px] rounded-full" />
        </div>

        {/* Watermark logos */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
          {[{t:"8%",l:"5%"},{t:"8%",l:"50%"},{t:"8%",l:"88%"},{t:"50%",l:"20%"},{t:"50%",l:"75%"},{t:"85%",l:"5%"},{t:"85%",l:"50%"},{t:"85%",l:"88%"}].map((p,i)=>(
            <img key={i} src="/images/hysspo-bg-preview.png" className="absolute select-none w-48"
              style={{top:p.t,left:p.l,transform:"translate(-50%,-50%) rotate(-15deg)"}} alt="" />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/10 border border-amber-400/25 mb-8">
            <span className="text-amber-400 text-xs">✦</span>
            <span className="text-[10px] tracking-[0.4em] uppercase text-amber-400 font-black">{copy.badge}</span>
            <span className="text-amber-400 text-xs">✦</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif leading-tight mb-4 text-white">
            {copy.heroTitle}
          </h1>
          <p className="text-green-400 text-lg md:text-xl font-serif italic mb-6">{copy.heroSub}</p>
          <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-12">
            {copy.heroDesc}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Primary: Enroll */}
            <a href={STRIPE_MASTERCLASS} target="_blank" rel="noreferrer" className="relative group cursor-pointer">
              <button className="relative px-10 py-5 bg-transparent border-none text-white font-black text-sm uppercase tracking-widest cursor-pointer z-10 transition-transform active:scale-95">
                {copy.enrollBtn}
                <div className="absolute inset-0 -z-10 rounded-full border border-amber-400/30 bg-amber-400/15 shadow-[inset_0_0_14px_rgba(251,191,36,0.3)] transition-all duration-300 group-hover:bg-amber-400/30 group-hover:shadow-[0_0_25px_rgba(251,191,36,0.3)]" />
                <div className="absolute inset-0 -z-10 rounded-full p-px"
                  style={{background:"linear-gradient(180deg,rgba(251,191,36,0.5) 0%,rgba(251,191,36,0) 100%)",WebkitMask:"linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor"}} />
              </button>
            </a>

            {/* Secondary: Dashboard or Sign In */}
            <button
              onClick={() => navigate(isAuthed ? "/academy-dashboard" : "/login")}
              className="relative group cursor-pointer px-10 py-5 rounded-full border border-white/15 bg-white/5 text-white/70 font-black text-sm uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all active:scale-95"
            >
              {isAuthed ? copy.dashBtn : copy.signinBtn}
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-14 flex flex-wrap justify-center gap-8 text-white/30 text-xs uppercase tracking-widest font-black">
            {["Lifetime Access", "15 Herb Modules", "Downloadable PDFs", "Bilingual"].map((t,i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="text-green-500">✦</span>{t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CURRICULUM GRID
      ══════════════════════════════════════════════════ */}
      <section className="relative py-24 px-6 bg-[#061411]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-5%] right-[-5%] w-125 h-125 bg-green-500/6 blur-[100px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-amber-500/50" />
              <span className="text-[10px] tracking-[0.5em] uppercase text-amber-400 font-black">What You'll Learn</span>
              <div className="h-px w-8 bg-amber-500/50" />
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-4">
              {copy.curriculumTitle}
            </h2>
            <p className="text-gray-400 text-sm font-light max-w-lg mx-auto">{copy.curriculumSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {herbs.map((herb, i) => (
              <div key={i} className="group relative rounded-[1.75rem] overflow-hidden border border-green-500/15 hover:border-green-400/35 transition-all duration-500 cursor-default"
                style={{ background: "linear-gradient(135deg, #1c4d3b 0%, #123326 100%)" }}>
                {/* Top gradient border */}
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-green-400/40 to-transparent" />

                <div className="p-5">
                  <div className="text-2xl mb-3">{herb.emoji}</div>
                  <h3 className="text-white font-serif text-sm leading-tight mb-1">{herb.name}</h3>
                  <p className="text-green-400/60 text-[9px] italic mb-3 font-light">{herb.latin}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-widest text-amber-400/80 font-black leading-tight max-w-[70%]">{herb.benefit}</span>
                    <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20 text-[9px]">
                      <FaLock />
                    </div>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 30px rgba(74,222,128,0.08)" }} />
              </div>
            ))}
          </div>

          <p className="text-center text-white/20 text-xs mt-8 italic">
            <FaLock className="inline mr-1.5 mb-0.5" />{copy.lockedLabel}
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CONSULTATION CARD
      ══════════════════════════════════════════════════ */}
      <section className="relative py-24 px-6 bg-[#0b1f1a]">
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-[2.5rem] overflow-hidden border border-amber-400/20 shadow-2xl">
            {/* BG image */}
            <img src="/images/journey-to-wellness.jpeg" className="absolute inset-0 w-full h-full object-cover opacity-20 brightness-50" alt="" />
            <div className="absolute inset-0 bg-linear-to-br from-[#0b1f1a]/90 via-[#0b1f1a]/70 to-transparent" />

            <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 mb-5">
                  <span className="text-amber-400 text-[9px] font-black uppercase tracking-widest">Private Session • $25</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-2">{copy.consultTitle}</h2>
                <p className="text-amber-400/80 text-sm italic mb-4 font-light">{copy.consultSub}</p>
                <p className="text-gray-300 text-sm leading-relaxed font-light">{copy.consultDesc}</p>
              </div>

              <div className="shrink-0 flex flex-col items-center gap-4 md:items-end">
                <div className="text-center">
                  <p className="text-4xl font-serif text-white font-bold">$25</p>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest">per session</p>
                </div>
                <a href={STRIPE_CONSULTATION} target="_blank" rel="noreferrer" className="relative group cursor-pointer">
                  <button className="relative px-8 py-4 bg-transparent border-none text-white font-black text-[10px] uppercase tracking-widest cursor-pointer z-10 transition-transform active:scale-95 whitespace-nowrap">
                    {copy.consultBtn}
                    <div className="absolute inset-0 -z-10 rounded-full border border-amber-400/30 bg-amber-400/15 shadow-[inset_0_0_12px_rgba(251,191,36,0.25)] transition-all duration-300 group-hover:bg-amber-400/28" />
                    <div className="absolute inset-0 -z-10 rounded-full p-px"
                      style={{background:"linear-gradient(180deg,rgba(251,191,36,0.45) 0%,rgba(251,191,36,0) 100%)",WebkitMask:"linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor"}} />
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          5 PILLARS
      ══════════════════════════════════════════════════ */}
      <section className="relative py-24 px-6 bg-[#061411] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-150 bg-green-500/5 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-green-500/40" />
              <span className="text-[10px] tracking-[0.5em] uppercase text-green-400 font-black">The Learning Journey</span>
              <div className="h-px w-8 bg-green-500/40" />
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-4">{copy.pillarsTitle}</h2>
            <p className="text-gray-400 text-sm font-light max-w-md mx-auto">{copy.pillarsSub}</p>
          </div>

          <div className="space-y-2">
            {pillars.map((p, i) => (
              <div key={i} className="group flex flex-col md:flex-row items-start gap-6 p-6 md:p-8 rounded-[1.75rem] border border-white/5 bg-white/2 hover:border-green-500/20 hover:bg-white/4 transition-all duration-500">
                <div className="flex items-center gap-4 md:block md:text-right shrink-0 md:w-32">
                  <span className="text-[9px] tracking-[0.4em] uppercase text-green-400/50 font-black md:block">{p.phase}</span>
                  <div className="w-10 h-10 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 md:mt-2 md:ml-auto">
                    {p.icon}
                  </div>
                </div>
                <div className="flex-1 border-l border-white/8 pl-6 md:pl-8">
                  <h3 className="text-white font-serif text-xl mb-2 group-hover:text-green-400 transition-colors">{p.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          BOTTOM CTA BANNER (FAQ style isolated backdrop)
      ══════════════════════════════════════════════════ */}
      <section className="relative py-32 px-6 bg-[#0b1f1a] overflow-hidden">
        {/* Isolated backdrop — 15% from edges */}
        <div className="absolute top-[15%] bottom-[15%] left-0 right-0 pointer-events-none overflow-hidden z-0"
          style={{ background: "linear-gradient(135deg, #1a3d2b 0%, #2d5a3d 50%, #1a3d2b 100%)" }}>
          <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[#0b1f1a] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#0b1f1a] to-transparent" />
          <div className="absolute top-1/3 left-1/4 w-100 h-100 bg-green-400/20 blur-[90px] rounded-full mix-blend-multiply" style={{animation:"gentle-fade 7s ease-in-out infinite"}} />
          <div className="absolute bottom-1/4 right-1/4 w-100 h-100 bg-amber-400/15 blur-[90px] rounded-full mix-blend-multiply" style={{animation:"gentle-fade 9s ease-in-out infinite",animationDelay:"3s"}} />
        </div>

        {/* Watermark logos */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03] z-0">
          {[{t:"15%",l:"5%"},{t:"15%",l:"50%"},{t:"15%",l:"88%"},{t:"75%",l:"20%"},{t:"75%",l:"70%"}].map((p,i)=>(
            <img key={i} src="/images/hysspo-bg-preview.png" className="absolute select-none w-48"
              style={{top:p.t,left:p.l,transform:"translate(-50%,-50%) rotate(-15deg)"}} alt="" />
          ))}
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/10 border border-amber-400/20 mb-8">
            <span className="text-amber-400 text-[9px] font-black uppercase tracking-widest">🌿 Begin Your Sacred Return</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-4">
            {copy.ctaTitle}
          </h2>
          <p className="text-green-400 font-serif italic text-lg md:text-xl mb-6">{copy.ctaSub}</p>
          <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed max-w-xl mx-auto mb-12">
            {copy.ctaDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={STRIPE_MASTERCLASS} target="_blank" rel="noreferrer" className="relative group cursor-pointer">
              <button className="relative px-10 py-5 bg-transparent border-none text-white font-black text-sm uppercase tracking-widest cursor-pointer z-10 transition-transform active:scale-95">
                {copy.ctaEnroll}
                <div className="absolute inset-0 -z-10 rounded-full border border-amber-400/30 bg-amber-400/15 shadow-[inset_0_0_14px_rgba(251,191,36,0.3)] transition-all duration-300 group-hover:bg-amber-400/28 group-hover:shadow-[0_0_25px_rgba(251,191,36,0.3)]" />
                <div className="absolute inset-0 -z-10 rounded-full p-px"
                  style={{background:"linear-gradient(180deg,rgba(251,191,36,0.5) 0%,rgba(251,191,36,0) 100%)",WebkitMask:"linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)",WebkitMaskComposite:"xor"}} />
              </button>
            </a>

            <Link to="/login"
              className="px-10 py-5 rounded-full border border-white/15 bg-white/5 text-white/60 font-black text-sm uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all active:scale-95 cursor-pointer">
              {copy.ctaSignin}
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes gentle-fade { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
      `}</style>
    </div>
  );
}

import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import SEO from "../components/SEO";

const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL  ?? "";
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";
const supabase = (SUPABASE_URL && SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL")
  ? createClient(SUPABASE_URL, SUPABASE_ANON)
  : null;

// ─── Types ───────────────────────────────────────────────
interface Herb {
  id: number;
  name: string;
  latinName: string;
  category: string;
  vimeoId: string;        // Vimeo video ID (placeholder until real IDs added)
  overview: string;
  benefits: string[];
  safety: string;
  pdfLabel?: string;
}

// ─── 15 Herb Catalogue ───────────────────────────────────
const HERBS: Herb[] = [
  {
    id: 1, name: "Soursop Leaves", latinName: "Annona muricata",
    category: "Immune & Cellular", vimeoId: "76979871",
    overview: "Soursop leaves are dried and steeped as a tea, releasing acetogenins — compounds studied extensively for anti-tumor and immune-modulating properties. Harvest mature leaves, rinse, and sun-dry for 3 days before use.",
    benefits: ["Immune system support", "Anti-inflammatory action", "Digestive comfort", "Promotes restful sleep"],
    safety: "Avoid during pregnancy. Do not combine with blood-pressure medication without guidance. Max: 1 cup daily for long-term use.",
  },
  {
    id: 2, name: "Calendula Flower", latinName: "Calendula officinalis",
    category: "Skin & Healing", vimeoId: "76979871",
    overview: "Vibrant orange petals cold-infused into carrier oils or steeped as a tea. Rich in flavonoids and triterpene saponins that support tissue regeneration and soothe inflamed mucous membranes.",
    benefits: ["Skin barrier repair", "Wound healing acceleration", "Lymphatic stimulation", "Antifungal properties"],
    safety: "Generally very safe. Avoid if allergic to plants in the Asteraceae family (e.g., ragweed, chamomile).",
  },
  {
    id: 3, name: "Passion Flower", latinName: "Passiflora incarnata",
    category: "Nervous System", vimeoId: "76979871",
    overview: "The aerial parts — leaves, stems, and flowers — are harvested before full bloom for peak flavonoid content. Acts on GABA receptors to promote calm without sedation. Ideal as an evening tea blend.",
    benefits: ["Anxiety & stress reduction", "Improved sleep onset", "Muscle relaxation", "Nervous system tonic"],
    safety: "Avoid combining with pharmaceutical sedatives or MAOIs. Not for use during pregnancy.",
  },
  {
    id: 4, name: "Moringa Leaf", latinName: "Moringa oleifera",
    category: "Nutritive Tonic", vimeoId: "76979871",
    overview: "Leaves are harvested young, quickly dried at low heat to preserve vitamin C and chlorophyll, then powdered. One of the most nutrient-dense plants on Earth — a complete amino acid profile in a leaf.",
    benefits: ["Iron & mineral replenishment", "Blood sugar regulation", "Anti-inflammatory", "Energy & vitality support"],
    safety: "The root and bark have oxytocic properties — avoid during pregnancy. Leaf powder is safe for most adults.",
  },
  {
    id: 5, name: "Myrrh Resin", latinName: "Commiphora myrrha",
    category: "Antimicrobial", vimeoId: "76979871",
    overview: "Harvested by scoring the bark of the Commiphora tree in the Horn of Africa. The oleo-gum-resin is rich in terpenoids. Used as a tincture, powder, or incense. A sacred herb in Ethiopian healing traditions.",
    benefits: ["Oral health & gum healing", "Antifungal & antibacterial", "Respiratory tract support", "Wound disinfection"],
    safety: "Avoid high doses during pregnancy. Do not use for extended periods without breaks. Consult if on blood-thinning medications.",
  },
  {
    id: 6, name: "Dandelion Root", latinName: "Taraxacum officinale",
    category: "Liver & Detox", vimeoId: "76979871",
    overview: "Roots are harvested in autumn when inulin stores peak, then roasted or used fresh. A premier hepatic herb — stimulates bile production, supports phase II liver detox, and acts as a gentle diuretic.",
    benefits: ["Liver detoxification", "Digestive bitters action", "Kidney support", "Blood sugar balance"],
    safety: "Generally safe. May interact with diuretic medications. Avoid if you have bile duct obstruction.",
  },
  {
    id: 7, name: "Ashwagandha Root", latinName: "Withania somnifera",
    category: "Adaptogen", vimeoId: "76979871",
    overview: "The root is dried and powdered — look for KSM-66 or Sensoril extracts for standardized withanolide content. Classified as a Rasayana in Ayurveda, meaning a substance that promotes longevity and vitality.",
    benefits: ["Cortisol regulation", "Thyroid support", "Muscle recovery", "Male fertility enhancement"],
    safety: "Avoid during pregnancy. May enhance effects of thyroid medication — monitor levels. Nightshade family, avoid if sensitive.",
  },
  {
    id: 8, name: "Chaste Berry (Vitex)", latinName: "Vitex agnus-castus",
    category: "Hormonal Balance", vimeoId: "76979871",
    overview: "Dried berries are tinctured or encapsulated. Acts on the pituitary gland to regulate luteinizing hormone (LH) — effectively raising progesterone in the luteal phase. Results typically take 3–6 months of consistent use.",
    benefits: ["PMS symptom reduction", "Cycle regulation", "Progesterone support", "Fibroid management support"],
    safety: "Do not combine with hormonal contraceptives or dopamine medications. Not for use during pregnancy.",
  },
  {
    id: 9, name: "Turmeric Root", latinName: "Curcuma longa",
    category: "Anti-Inflammatory", vimeoId: "76979871",
    overview: "Fresh or dried rhizome is powdered and combined with black pepper (piperine) and a fat source to increase curcumin bioavailability by up to 2000%. The golden standard for systemic inflammation.",
    benefits: ["Joint pain relief", "Gut lining repair", "Brain BDNF support", "Cardiovascular protection"],
    safety: "High doses may thin blood — avoid pre-surgery. Gallstone sufferers should consult first. Stains fabric and skin.",
  },
  {
    id: 10, name: "Guava Leaf", latinName: "Psidium guajava",
    category: "Blood Sugar", vimeoId: "76979871",
    overview: "Young leaves are harvested, dried, and steeped as tea. Clinical studies in Japan and Brazil demonstrate significant postprandial glucose reduction. The tannins and quercetin act synergistically on glucose transporters.",
    benefits: ["Postprandial blood sugar control", "Diarrhea relief", "Antibacterial oral care", "Weight management support"],
    safety: "Generally safe. Those on diabetic medication should monitor glucose levels closely as combined effect may be significant.",
  },
  {
    id: 11, name: "Papaya Leaf", latinName: "Carica papaya",
    category: "Digestive & Immune", vimeoId: "76979871",
    overview: "Fresh leaves are juiced or dried and powdered. Rich in papain, a proteolytic enzyme that breaks down proteins and supports gut health. Also studied for its ability to increase platelet count in dengue fever.",
    benefits: ["Protein digestion support", "Platelet production", "Anti-parasitic properties", "Liver enzyme normalization"],
    safety: "Avoid during pregnancy — papain is strongly contraindicated. May cause allergic reactions in latex-sensitive individuals.",
  },
  {
    id: 12, name: "Hawthorn Leaf & Flower", latinName: "Crataegus monogyna",
    category: "Cardiovascular", vimeoId: "76979871",
    overview: "Both the leaves and flowers are harvested in spring before full bloom, dried carefully to preserve oligomeric proanthocyanidins (OPCs). One of the most researched herbs for cardiac muscle support and arterial flexibility.",
    benefits: ["Cardiac muscle tonification", "Blood pressure regulation", "Arterial flexibility", "Cholesterol support"],
    safety: "May potentiate cardiac medications (digoxin, beta-blockers). Always consult if on heart medication. Not for acute cardiac events.",
  },
  {
    id: 13, name: "Slippery Elm Bark", latinName: "Ulmus rubra",
    category: "Gut Healing", vimeoId: "76979871",
    overview: "The inner bark is harvested sustainably from mature trees, dried and powdered. When mixed with water it forms a mucilaginous gel that coats and soothes the entire gastrointestinal tract from mouth to colon.",
    benefits: ["GERD & acid reflux relief", "Leaky gut support", "IBS soothing", "Inflammatory bowel comfort"],
    safety: "Very safe — used as baby food historically. May slow absorption of other medications, take 2 hours apart.",
  },
  {
    id: 14, name: "Artemisia (Ariti)", latinName: "Artemisia absinthium",
    category: "Antiparasitic", vimeoId: "76979871",
    overview: "Known locally as Ariti in Ethiopia, this bitter herb contains thujone and absinthin. Used traditionally for intestinal parasites. The bitter principles stimulate digestive secretions and create an inhospitable environment for parasites.",
    benefits: ["Intestinal parasite cleanse", "Digestive bitters", "Appetite stimulation", "Gallbladder tonic"],
    safety: "Not for long-term use — max 4-week protocols. Avoid during pregnancy and lactation. High doses are neurotoxic.",
  },
  {
    id: 15, name: "Essiac Blend", latinName: "Proprietary Herbal Formula",
    category: "Detox & Cellular", vimeoId: "76979871",
    overview: "A sacred 4-herb formula (Burdock Root, Sheep Sorrel, Slippery Elm, Turkey Rhubarb Root) developed by Canadian nurse Rene Caisse from Ojibwe medicine. Used as a whole-body detox and cellular support tonic.",
    benefits: ["Whole-body detoxification", "Lymphatic cleansing", "Antioxidant cellular protection", "Immune modulation"],
    safety: "Avoid during pregnancy. Not for use with immunosuppressant medication. Complete 21-day cycles with 7-day breaks.",
  },
];

// ─── Tab type ─────────────────────────────────────────────
type Tab = "overview" | "benefits" | "safety";

export default function CourseDashboard() {
  const navigate = useNavigate();

  // Auth + access state
  const [userId, setUserId]         = useState<string | null>(null);
  const [checking, setChecking]     = useState(true);

  // Progress state (set of completed herb IDs)
  const [completed, setCompleted]   = useState<Set<number>>(new Set());
  const [savingId, setSavingId]     = useState<number | null>(null);

  // UI state
  const [selectedHerb, setSelectedHerb] = useState<Herb>(HERBS[0]);
  const [activeTab, setActiveTab]       = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen]   = useState(false);

  const [isAmharic, setIsAmharic] = useState(() => localStorage.getItem("hyssop_lang") === "am");
  useEffect(() => {
    const h = () => setIsAmharic(localStorage.getItem("hyssop_lang") === "am");
    window.addEventListener("languageChange", h);
    return () => window.removeEventListener("languageChange", h);
  }, []);

  // ── Auth guard + profile load ──────────────────────────
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (!supabase) {
        if (!cancelled) setChecking(false);
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (cancelled) return;
      if (!session?.user) { navigate("/login", { replace: true }); return; }

      const { data: profile } = await supabase
        .from("profiles")
        .select("has_academy_access")
        .eq("id", session.user.id)
        .single();

      if (cancelled) return;
      if (!profile?.has_academy_access) { navigate("/login?no_access=1", { replace: true }); return; }

      setUserId(session.user.id);
      setChecking(false);
    };

    void run();
    return () => { cancelled = true; };
  }, [navigate]);

  // ── Load saved progress ────────────────────────────────
  useEffect(() => {
    if (!userId || !supabase) return;
    let cancelled = false;

    supabase
      .from("academy_progress")
      .select("herb_id")
      .eq("user_id", userId)
      .then(({ data }) => {
        if (cancelled || !data) return;
        setCompleted(new Set(data.map((r: { herb_id: number }) => r.herb_id)));
      });

    return () => { cancelled = true; };
  }, [userId]);

  // ── Toggle completion ──────────────────────────────────
  const toggleComplete = useCallback(async (herb: Herb) => {
    if (!userId || !supabase) return;
    const isNowComplete = !completed.has(herb.id);
    setSavingId(herb.id);

    setCompleted(prev => {
      const next = new Set(prev);
      if (isNowComplete) { next.add(herb.id); } else { next.delete(herb.id); }
      return next;
    });

    if (isNowComplete) {
      await supabase.from("academy_progress").upsert(
        { user_id: userId, herb_id: herb.id },
        { onConflict: "user_id,herb_id" }
      );
    } else {
      await supabase.from("academy_progress")
        .delete()
        .eq("user_id", userId)
        .eq("herb_id", herb.id);
    }
    setSavingId(null);
  }, [userId, completed]);

  const handleSignOut = async () => {
    await supabase?.auth.signOut();
    navigate("/", { replace: true });
  };

  const progressPct = Math.round((completed.size / HERBS.length) * 100);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#061411] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1f1a] text-white font-sans selection:bg-green-500/30 overflow-hidden">
      <SEO
        title="Hyssop Academy | Herbal Learning Platform"
        description="Your personal herbal learning sanctuary."
        url="https://hyssopherb.com/academy"
        noindex={true}
      />

      {/* ── TOP BAR ─────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-4 md:px-8 border-b border-white/8"
        style={{ background: "rgba(11,31,26,0.85)", backdropFilter: "blur(24px)" }}>
        <div className="flex items-center gap-3">
          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(o => !o)}
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            aria-label="Toggle sidebar"
          >
            <span className="w-5 h-px bg-white/60 rounded" />
            <span className="w-4 h-px bg-white/60 rounded" />
            <span className="w-5 h-px bg-white/60 rounded" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" className="w-7 h-7 brightness-110" alt="Hyssop" />
            <div className="leading-none">
              <span className="text-sm font-bold text-white">Hyssop</span>
              <span className="text-[9px] text-green-400 uppercase tracking-[0.2em] font-black block">Academy</span>
            </div>
          </Link>
        </div>

        {/* Progress bar — center */}
        <div className="hidden sm:flex items-center gap-3 flex-1 mx-8 max-w-xs">
          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[10px] text-white/40 font-black uppercase tracking-widest whitespace-nowrap">
            {completed.size}/{HERBS.length}
          </span>
        </div>

        <button
          onClick={handleSignOut}
          className="px-3 py-1.5 rounded-lg border border-red-500/25 bg-red-500/10 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all cursor-pointer"
        >
          Sign Out
        </button>
      </header>

      {/* ── MAIN LAYOUT ─────────────────────────────────── */}
      <div className="flex h-screen pt-14">

        {/* ── SIDEBAR ─────────────────────────────────────── */}
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`fixed md:relative top-14 left-0 bottom-0 z-40 w-72 shrink-0 flex flex-col border-r border-white/8 transition-transform duration-300 md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{ background: "rgba(6,20,17,0.96)", backdropFilter: "blur(20px)" }}
        >
          {/* Sidebar header */}
          <div className="px-5 py-4 border-b border-white/8">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
              {isAmharic ? "15 ዕፅዋቶች" : "15 Sacred Herbs"}
            </p>
            {/* Mobile progress */}
            <div className="flex items-center gap-2 mt-2 sm:hidden">
              <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full transition-all duration-700" style={{ width: `${progressPct}%` }} />
              </div>
              <span className="text-[9px] text-white/40 font-black">{completed.size}/{HERBS.length}</span>
            </div>
          </div>

          {/* Herb list */}
          <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1">
            {HERBS.map((herb) => {
              const done = completed.has(herb.id);
              const active = selectedHerb.id === herb.id;
              return (
                <button
                  key={herb.id}
                  onClick={() => { setSelectedHerb(herb); setActiveTab("overview"); setSidebarOpen(false); }}
                  className={`w-full text-left px-3 py-3 rounded-2xl flex items-center gap-3 transition-all duration-200 cursor-pointer group ${
                    active
                      ? "bg-green-600/20 border border-green-500/30"
                      : "hover:bg-white/4 border border-transparent"
                  }`}
                >
                  {/* Completion dot */}
                  <div className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-[10px] border transition-all ${
                    done
                      ? "bg-green-500 border-green-400 text-white"
                      : "border-white/15 text-white/20"
                  }`}>
                    {done ? "✓" : herb.id}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-serif leading-tight truncate transition-colors ${
                      active ? "text-white" : done ? "text-green-400/80" : "text-white/60"
                    }`}>
                      {herb.name}
                    </p>
                    <p className="text-[9px] uppercase tracking-widest text-white/25 truncate">{herb.category}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ── MAIN WORKSPACE ──────────────────────────────── */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-10">

            {/* Herb title */}
            <div className="mb-6">
              <span className="text-[10px] tracking-[0.4em] uppercase text-green-400/70 font-black">{selectedHerb.category}</span>
              <h1 className="text-3xl md:text-4xl font-serif text-white mt-1 leading-tight">{selectedHerb.name}</h1>
              <p className="text-white/30 text-sm italic mt-1">{selectedHerb.latinName}</p>
            </div>

            {/* Video player */}
            <div className="relative w-full rounded-3xl overflow-hidden border border-white/10 bg-black/40 mb-6"
              style={{ paddingTop: "56.25%", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
              <iframe
                key={selectedHerb.vimeoId}
                src={`https://player.vimeo.com/video/${selectedHerb.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479&dnt=1`}
                className="absolute inset-0 w-full h-full rounded-3xl"
                allow="autoplay; fullscreen; picture-in-picture"
                title={selectedHerb.name}
              />
            </div>

            {/* Tab bar */}
            <div className="flex gap-1 bg-white/5 p-1 rounded-2xl mb-6 border border-white/8">
              {(["overview", "benefits", "safety"] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                    activeTab === tab ? "bg-green-600 text-white shadow" : "text-white/40 hover:text-white"
                  }`}
                >
                  {tab === "overview" ? (isAmharic ? "አጠቃቀም" : "Overview & Prep")
                    : tab === "benefits" ? (isAmharic ? "ጥቅሞች" : "Energetics & Benefits")
                    : (isAmharic ? "ደህንነት" : "Safety & Downloads")}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="bg-white/3 border border-white/8 rounded-3xl p-6 md:p-8 mb-6 min-h-48">
              {activeTab === "overview" && (
                <p className="text-gray-300 leading-relaxed text-sm md:text-base font-light">
                  {selectedHerb.overview}
                </p>
              )}

              {activeTab === "benefits" && (
                <ul className="space-y-3">
                  {selectedHerb.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400 text-[10px] shrink-0">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "safety" && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-amber-500/8 border border-amber-500/20 rounded-xl">
                    <span className="text-amber-400 mt-0.5 shrink-0">⚠</span>
                    <p className="text-amber-200/80 text-sm leading-relaxed">{selectedHerb.safety}</p>
                  </div>
                  {selectedHerb.pdfLabel && (
                    <button className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-white/60 text-xs uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer">
                      📄 {selectedHerb.pdfLabel}
                    </button>
                  )}
                  <p className="text-white/25 text-xs italic">
                    PDF downloads will be available once your instructor uploads course materials.
                  </p>
                </div>
              )}
            </div>

            {/* Mark complete button */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => toggleComplete(selectedHerb)}
                disabled={savingId === selectedHerb.id}
                className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all cursor-pointer disabled:opacity-50 ${
                  completed.has(selectedHerb.id)
                    ? "bg-green-600/20 border border-green-500/40 text-green-400 hover:bg-red-500/15 hover:border-red-500/30 hover:text-red-400"
                    : "bg-green-600 hover:bg-green-500 text-white shadow-lg hover:shadow-green-500/20"
                }`}
              >
                {savingId === selectedHerb.id ? (
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : completed.has(selectedHerb.id) ? (
                  <span>✓</span>
                ) : null}
                {savingId === selectedHerb.id
                  ? "Saving..."
                  : completed.has(selectedHerb.id)
                  ? (isAmharic ? "ተጠናቋል — ሰርዝ" : "Completed — Undo")
                  : (isAmharic ? "እንደተጠናቀቀ ምልክት ያድርጉ" : "Mark as Completed")}
              </button>

              {/* Navigate next herb */}
              {selectedHerb.id < HERBS.length && (
                <button
                  onClick={() => { setSelectedHerb(HERBS[selectedHerb.id]); setActiveTab("overview"); }}
                  className="px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white/50 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                >
                  Next Herb →
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

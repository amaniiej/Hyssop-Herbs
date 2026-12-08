import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const [active, setActive]         = useState("home");
  const [menuOpen, setMenuOpen]     = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [isAmharic, setIsAmharic] = useState(() => {
    return localStorage.getItem("hyssop_lang") === "am";
  });

  const navigate = useNavigate();
  const location = useLocation();

  const labels = {
    en: { home: "Home", about: "About Us", services: "Services", shop: "Shop", faq: "FAQs", contact: "Contact Us", shopBtn: "Shop Now", navigate: "Navigate", langToggle: "አማ" },
    am: { home: "መነሻ", about: "ስለ እኛ", services: "አገልግሎቶቻችን", shop: "ኸርቦቻችን", faq: "ለጥያቄዎ መልስ", contact: "እኛን ያገኙ", shopBtn: "አሁኑኑ ይግዙ", navigate: "ይምረጡ", langToggle: "En" },
  };
  const t = isAmharic ? labels.am : labels.en;

  const toggleLanguage = () => {
    const next = !isAmharic;
    setIsAmharic(next);
    localStorage.setItem("hyssop_lang", next ? "am" : "en");
    window.dispatchEvent(new Event("languageChange"));
  };

  useEffect(() => {
    const id = setTimeout(() => setMenuOpen(false), 0);
    return () => clearTimeout(id);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (location.pathname === "/") {
            const sections = ["home", "about", "products", "story", "services", "reviews", "faq", "contact"];
            let current = "home";
            for (const s of sections) {
              const el = document.getElementById(s);
              if (el) {
                const r = el.getBoundingClientRect();
                if (r.top <= 200 && r.bottom >= 200) { current = s; break; }
              }
            }
            setActive(current);
          } else {
            setActive(location.pathname.split("/")[1] || "home");
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    if (location.pathname === "/" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname, location.hash]);

  // ── SCROLL DETECTION FOR NAVBAR BACKGROUND ──
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (target: string, isPage: boolean) => {
    setMenuOpen(false);
    if (isPage) {
      navigate(`/${target === "home" ? "" : target}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      if (location.pathname !== "/") navigate(`/#${target}`);
      else document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const leftItems = [
    { name: t.home,     id: "home",     type: "scroll" },
    { name: t.services, id: "services", type: "scroll" },
    { name: t.shop,     id: "shop",     type: "page"   },
  ];

  const rightItems = [
    { name: t.faq,     id: "faq",     type: "scroll" },
    { name: t.about,   id: "about",   type: "page"   },
    { name: t.contact, id: "contact", type: "page"   },
  ];

  return (
    <>
      {/* ── DESKTOP NAVBAR ── */}
      <div className="fixed top-0 left-0 right-0 z-[5000] hidden md:block">
        <div className="max-w-[1400px] mx-auto px-6 pt-4">
          <div className={`flex items-center justify-between px-8 py-4 transition-all duration-300 ${
            isScrolled
              ? "bg-[#0b1f1a]/70 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-full"
              : ""
          }`}>

          {/* LEFT NAV LINKS */}
          <div className="flex items-center gap-8">
            {leftItems.map(item => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id, item.type === "page")}
                  className={`relative text-[12px] font-semibold tracking-wide transition-all duration-300 cursor-pointer
                    ${isActive ? "text-white" : "text-white/60 hover:text-white"}`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-white/60 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* CENTER — Brand name */}
          <div
            className="absolute left-1/2 -translate-x-1/2 cursor-pointer flex items-center gap-2"
            onClick={() => handleNav("home", true)}
          >
            <img src="/logo.png" className="w-6 h-6 brightness-110" alt="Hyssop" />
            <span className="text-white font-bold text-[15px] tracking-tight whitespace-nowrap">
              Hyssop Herbs & Wellness
            </span>
          </div>

          {/* RIGHT — lang toggle + shop pill + menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="text-[12px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              {t.langToggle}
            </button>

            {rightItems.map(item => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id, item.type === "page")}
                  className={`relative text-[12px] font-semibold tracking-wide transition-all duration-300 cursor-pointer
                    ${isActive ? "text-white" : "text-white/60 hover:text-white"}`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-white/60 rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Shop Now pill — Acid Lime, the action that matters */}
            <button
              onClick={() => handleNav("shop", true)}
              className="ml-2 px-5 py-2 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-[12px] rounded-full cursor-pointer transition-all duration-300 hover:bg-[#d4ff4d] active:scale-95 shadow-[0_0_15px_rgba(198,255,26,0.25)]"
            >
              {t.shopBtn}
            </button>
          </div>

          </div>
        </div>
      </div>

      {/* ── MOBILE NAVBAR ── */}
      <div className="fixed top-0 left-0 right-0 z-[5000] md:hidden px-4 pt-3">
        <div className={`flex items-center justify-between px-5 py-3 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0b1f1a]/70 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-full"
            : ""
        }`}>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav("home", true)}>
          <img src="/logo.png" className="w-7 h-7 brightness-110" alt="Hyssop" />
          <span className="text-white font-bold text-[13px] tracking-tight">Hyssop Herbs</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav("shop", true)}
            className="px-4 py-1.5 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-[11px] rounded-full cursor-pointer"
          >
            {t.shopBtn}
          </button>
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="relative w-9 h-9 flex flex-col items-center justify-center gap-[5px] cursor-pointer z-[6000]"
            aria-label="Toggle menu"
          >
            <span className={`block h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${menuOpen ? "w-5 rotate-45 translate-y-[6.5px]" : "w-5"}`} />
            <span className={`block h-[1.5px] bg-white rounded-full transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-4 opacity-100"}`} />
            <span className={`block h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${menuOpen ? "w-5 -rotate-45 -translate-y-[6.5px]" : "w-5"}`} />
          </button>
        </div>
        </div>
      </div>

      {/* ── MOBILE OVERLAY ── */}
      <div
        className={`fixed inset-0 z-[4990] bg-black/60 backdrop-blur-sm transition-opacity duration-500 md:hidden
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* ── MOBILE DRAWER ── */}
      <div
        className="fixed top-0 right-0 bottom-0 z-[4995] w-[85vw] max-w-[340px] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden"
        style={{
          transform:      menuOpen ? "translateX(0)" : "translateX(100%)",
          background:     "rgba(6,20,17,0.98)",
          backdropFilter: "blur(40px)",
          borderLeft:     "1px solid rgba(255,255,255,0.07)",
          boxShadow:      "-20px 0 60px rgba(0,0,0,0.5)",
        }}
      >
        <div className="px-7 pt-24 pb-6 border-b border-white/[0.06] flex items-center justify-between">
          <p className="text-[10px] text-green-400/60 uppercase tracking-[0.5em] font-black">{t.navigate}</p>
          <button onClick={toggleLanguage} className="px-4 py-1.5 rounded-full border border-white/10 text-[11px] font-black uppercase text-amber-500 bg-white/5 active:scale-95 transition-all">
            {t.langToggle}
          </button>
        </div>

        <nav className="flex-1 px-7 py-6 flex flex-col gap-2 overflow-y-auto">
          {[...leftItems, ...rightItems].map((item, i) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id, item.type === "page")}
                className="group relative flex items-center gap-4 w-full text-left py-4 px-4 rounded-2xl transition-all duration-300 cursor-pointer"
                style={{
                  transitionDelay: menuOpen ? `${i * 40}ms` : "0ms",
                  opacity:   menuOpen ? 1 : 0,
                  transform: menuOpen ? "translateX(0)" : "translateX(20px)",
                  background: isActive ? "rgba(52,211,153,0.08)" : "transparent",
                }}
              >
                <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-0.5 rounded-full transition-all duration-300
                  ${isActive ? "h-6 bg-green-400" : "h-0 bg-transparent"}`} />
                <span className={`font-serif tracking-wide transition-colors duration-300
                  ${isActive ? "text-white" : "text-white/40"}
                  ${isAmharic ? "text-[24px]" : "text-xl"}`}>
                  {item.name}
                </span>
                {isActive && <span className="ml-auto text-green-400/60 text-xs">→</span>}
              </button>
            );
          })}
        </nav>

        <div className="px-8 py-8 border-t border-white/[0.06] flex flex-col gap-5">
          <button
            onClick={() => handleNav("shop", true)}
            className="w-full py-4 bg-[#C6FF1A] text-[#0b1f1a] font-black uppercase tracking-[0.25em] text-[10px] rounded-full cursor-pointer active:scale-95 transition-all shadow-[0_0_20px_rgba(198,255,26,0.2)]"
          >
            {t.shopBtn}
          </button>
        </div>
      </div>
    </>
  );
}

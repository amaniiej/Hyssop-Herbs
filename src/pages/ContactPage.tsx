import { useState, useEffect } from "react";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaEnvelope, FaGlobeAfrica, FaGlobeAmericas, FaPaperPlane } from "react-icons/fa";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? "";
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";
const supabase = (SUPABASE_URL && SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL")
  ? createClient(SUPABASE_URL, SUPABASE_ANON)
  : null;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState(import.meta.env.VITE_MERCHANT_WHATSAPP ?? "251952161260");

  useEffect(() => {
    async function loadWhatsappNumber() {
      try {
        if (supabase) {
          const { data, error } = await supabase
            .from("settings")
            .select("value")
            .eq("key", "whatsapp_number")
            .single();
          if (!error && data) {
            setWhatsappNumber(data.value);
          }
        }
      } catch (err) {
        console.warn("Failed to load WhatsApp setting from DB:", err);
      }
    }
    loadWhatsappNumber();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const whatsappText = `🌿 *HYSSOP HERBS - INQUIRY* 🌿\n----------------------------------------\n*From:* ${name}\n*Email:* ${email}\n*Message:* ${message}\n----------------------------------------\n`;
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, "_blank");
  };

  // logoGrid removed — using static background

  return (
    <div style={{ backgroundColor: "#1B4433" }} className="text-[#EEE4D0] min-h-screen flex flex-col font-sans selection:bg-[#C6FF1A]/30 overflow-x-hidden relative">
      <SEO
        title="Book a Consultation | Hyssop Herbs & Wellness"
        description="Book a $25 expert herbal consultation with Hyssop Herbs & Wellness. Get personalized guidance on liver health, hormonal balance, fertility, gut health, and more from a certified Ethiopian herbalist."
        url="https://hyssopherbs.com/contact"
      />
      <Navbar />

      {/* Static ambient glows — absolute so they don't repaint on scroll */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-150 h-150 bg-[#EEE4D0]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-125 h-125 bg-[#C6FF1A]/3 blur-[130px] rounded-full" />
      </div>
 
      <main className="relative z-10 grow flex items-center pt-20 md:pt-32 pb-12 px-6">
        <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-x-12 gap-y-16 items-center lg:-translate-y-[13%]">

          {/* --- LEFT SIDE: THE INFO --- */}
          <div className="space-y-8 md:space-y-10 lg:pr-12">
            <header>
              <h2 className="text-5xl md:text-6xl lg:text-8xl font-serif leading-tight text-[#EEE4D0] mb-4 md:mb-6">
                Contact <span className="italic font-light text-[#EEE4D0]/60">Us</span>
              </h2>
              <p className="text-[#EEE4D0]/55 text-base md:text-lg font-light max-w-md leading-relaxed border-l-2 border-[#C6FF1A]/30 pl-6">
                ለፈውስ ጉዞዎ የባለሙያ ምክር ለማግኘት በዓለም ዙሪያ ካሉ ቅርንጫፎቻችን ጋር ይገናኙ።
              </p>
            </header>

            <div className="space-y-8 md:space-y-10 max-w-sm">
              {/* Branch: Ethiopia */}
              <a href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="flex items-center gap-3 text-[#C6FF1A]/70 mb-2">
                  <FaGlobeAfrica className="text-base group-hover:rotate-12 transition-transform duration-500" />
                  <span className="text-[10px] tracking-[0.4em] uppercase font-black opacity-70 group-hover:opacity-100 transition-opacity">Addis Ababa HQ</span>
                </div>
                <div className="pl-8 border-l border-[#EEE4D0]/10 group-hover:border-[#C6FF1A]/40 transition-all">
                  <p className="text-[#EEE4D0] text-lg font-serif leading-tight">Bole, Kekere building 1st floor room 1-012/5</p>
                  <p className="text-[#C6FF1A]/70 font-bold mt-2 text-sm tracking-widest">+251 99 826 7544</p>
                  <p className="text-[#C6FF1A]/70 font-bold mt-2 text-sm tracking-widest">+251 95 216 1260</p>
                </div>
              </a>

              {/* Branch: USA */}
              <div className="group">
                <div className="flex items-center gap-3 text-[#EEE4D0]/50 mb-2">
                  <FaGlobeAmericas className="text-base group-hover:rotate-12 transition-transform duration-500" />
                  <span className="text-[10px] tracking-[0.4em] uppercase font-black opacity-70 group-hover:opacity-100 transition-opacity">Texas Office</span>
                </div>
                <div className="pl-8 border-l border-[#EEE4D0]/10 group-hover:border-[#EEE4D0]/30 transition-all">
                  <p className="text-[#EEE4D0] text-lg font-serif leading-tight">Dallas, Texas 75038</p>
                  <p className="text-[#EEE4D0]/55 font-bold mt-2 text-sm tracking-widest">+1 214 756 7361</p>
                </div>
              </div>
            </div>

            {/* Email Contact */}
            <div className="-mt-5">
              <a href="mailto:Hyssopherbswelness@gmail.com" className="group flex items-center gap-4 hover:translate-x-2 transition-transform">
                <div className="w-10 h-10 rounded-full border border-[#EEE4D0]/10 flex items-center justify-center bg-[#EEE4D0]/5 group-hover:bg-[#C6FF1A] group-hover:border-[#C6FF1A] transition-all">
                  <FaEnvelope className="text-xs text-[#EEE4D0]/50 group-hover:text-[#1B4433]" />
                </div>
                <span className="text-sm font-bold tracking-tight text-[#EEE4D0]/55 group-hover:text-[#EEE4D0] border-b border-[#EEE4D0]/10 pb-1 break-all">
                  Hyssopherbswelness@gmail.com
                </span>
              </a>
            </div>
          </div>

          {/* --- RIGHT SIDE: COMPACT FORM --- */}
          <div className="w-full max-w-md lg:ml-auto">
            <form onSubmit={handleSubmit} className="space-y-12 relative">
              <div className="grid md:grid-cols-2 gap-10">

                {/* Name */}
                <div className="relative group">
                  <input
                    type="text"
                    required
                    placeholder=" "
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="peer w-full bg-transparent border-b border-[#EEE4D0]/20 py-3 text-sm text-[#EEE4D0] focus:outline-none transition-all placeholder-transparent"
                    id="name"
                  />
                  <label htmlFor="name"
                    className="absolute left-0 top-3 text-[11px] font-bold tracking-[0.4em] text-[#EEE4D0]/40 uppercase transition-all duration-300 peer-focus:-top-6 peer-focus:text-[#C6FF1A] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-[#C6FF1A]">
                    Full Name
                  </label>
                  <div className="absolute bottom-0 left-0 h-0.5 bg-[#C6FF1A] w-0 peer-focus:w-full transition-all duration-700" />
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    type="email"
                    required
                    placeholder=" "
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="peer w-full bg-transparent border-b border-[#EEE4D0]/20 py-3 text-sm text-[#EEE4D0] focus:outline-none transition-all placeholder-transparent"
                    id="email"
                  />
                  <label htmlFor="email"
                    className="absolute left-0 top-3 text-[11px] font-bold tracking-[0.4em] text-[#EEE4D0]/40 uppercase transition-all duration-300 peer-focus:-top-6 peer-focus:text-[#C6FF1A] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-[#C6FF1A]">
                    Email
                  </label>
                  <div className="absolute bottom-0 left-0 h-0.5 bg-[#C6FF1A] w-0 peer-focus:w-full transition-all duration-700" />
                </div>
              </div>

              {/* Message */}
              <div className="relative group pt-4">
                <textarea
                  rows={4}
                  required
                  placeholder=" "
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="peer w-full bg-transparent border-b border-[#EEE4D0]/20 py-3 text-sm text-[#EEE4D0] focus:outline-none transition-all placeholder-transparent resize-none"
                  id="msg"
                />
                <label htmlFor="msg"
                  className="absolute left-0 top-3 text-[11px] font-bold tracking-[0.4em] text-[#EEE4D0]/40 uppercase transition-all duration-300 peer-focus:-top-6 peer-focus:text-[#C6FF1A] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-[#C6FF1A]">
                  Your Message
                </label>
                <div className="absolute bottom-0 left-0 h-0.5 bg-[#C6FF1A] w-0 peer-focus:w-full transition-all duration-700" />
              </div>

              <div className="pt-6">
                <button type="submit"
                  className="group flex items-center gap-6 md:gap-10 bg-transparent text-[#EEE4D0]/70 uppercase tracking-[0.5em] text-[11px] font-black hover:text-[#C6FF1A] transition-all cursor-pointer">
                  <span>Send Inquiry</span>
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#EEE4D0]/15 flex items-center justify-center group-hover:bg-[#C6FF1A] group-hover:border-[#C6FF1A] group-hover:text-[#1B4433] transition-all">
                    <FaPaperPlane className="text-xs" />
                  </div>
                </button>
              </div>
            </form>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
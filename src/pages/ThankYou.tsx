import { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaCheckCircle, FaHourglassHalf, FaTimesCircle, FaWhatsapp, FaShoppingBag } from "react-icons/fa";
import { fetchPaymentStatus, buildWhatsAppOrderUrl, type PaymentStatus } from "../lib/checkout";

const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL  ?? "";
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";
const supabase = (SUPABASE_URL && SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL")
  ? createClient(SUPABASE_URL, SUPABASE_ANON)
  : null;

type View = "checking" | "paid" | "failed" | "expired" | "notfound" | "gaveup";

export default function ThankYou() {
  const [params] = useSearchParams();
  const txRef  = params.get("tx_ref") ?? "";
  const orderNo = params.get("order") ?? "";

  const [view, setView]       = useState<View>(txRef ? "checking" : "notfound");
  const [status, setStatus]   = useState<PaymentStatus | null>(null);
  const [whatsappNumber, setWhatsappNumber] = useState(import.meta.env.VITE_MERCHANT_WHATSAPP ?? "251952161260");
  const timerRef = useRef<number | null>(null);

  // WhatsApp number from settings (same pattern as the rest of the site)
  useEffect(() => {
    (async () => {
      try {
        if (supabase) {
          const { data, error } = await supabase
            .from("settings").select("value").eq("key", "whatsapp_number").single();
          if (!error && data) setWhatsappNumber(data.value);
        }
      } catch { /* env fallback stays */ }
    })();
  }, []);

  // Poll payment-status every 2s for up to 15 minutes.
  // Pauses when the tab is hidden to save battery/data on mobile.
  useEffect(() => {
    if (!txRef) return;
    let attempts = 0;
    const maxAttempts = 450; // 2s × 450 = 15 min
    let paused = false;

    const onVisibility = () => { paused = document.hidden; };
    document.addEventListener("visibilitychange", onVisibility);

    const poll = async () => {
      if (paused) {
        timerRef.current = window.setTimeout(poll, 2000);
        return;
      }
      const s = await fetchPaymentStatus(txRef);
      if (s) {
        setStatus(s);
        if (s.paid)                                 { setView("paid");    return; }
        if (s.payment_status === "expired")         { setView("expired"); return; }
        if (s.payment_status === "failed")          { setView("failed");  return; }
      }
      attempts += 1;
      if (attempts >= maxAttempts) { setView("gaveup"); return; }
      timerRef.current = window.setTimeout(poll, 2000);
    };
    poll();

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [txRef]);

  const amountLabel = status ? `${status.amount.toLocaleString("en-US")} ${status.currency}` : "";

  const waFallbackUrl = buildWhatsAppOrderUrl(whatsappNumber, {
    orderId: txRef || `HY-${orderNo}` || "—",
    name: "Chapa customer",
    email: "-",
    phone: "-",
    location: "-",
    items: "Order placed via online checkout (see order record)",
    total: amountLabel || "—",
    notes: "Online payment did not complete — confirming via WhatsApp",
  });

  return (
    <div className="min-h-screen bg-[#0b1f1a] text-[#EEE4D0] flex flex-col">
      <SEO
        title="Order Confirmation | Hyssop Herbs & Wellness"
        description="Your Hyssop Herbs order confirmation."
        url="https://hyssopherbs.com/thank-you"
      />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="w-full max-w-lg text-center">

          {view === "checking" && (
            <div className="flex flex-col items-center gap-6">
              <FaHourglassHalf className="text-5xl text-amber-400 thankyou-breathe" />
              <h1 className="text-3xl md:text-4xl font-serif text-white">Confirming your payment…</h1>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                {txRef ? (
                  <>Order <span className="font-mono text-[#C6FF1A]">{txRef}</span>{amountLabel ? <> · {amountLabel}</> : null}.<br />
                  This usually takes a few seconds. Please keep this page open.</>
                ) : "Loading your order…"}
              </p>
              <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-1/3 bg-[#C6FF1A] rounded-full thankyou-slide" />
              </div>
            </div>
          )}

          {view === "paid" && (
            <div className="flex flex-col items-center gap-6">
              <FaCheckCircle className="text-6xl text-green-400" />
              <h1 className="text-3xl md:text-4xl font-serif text-white">Payment Received 🌿</h1>
              <div className="bg-green-500/10 border border-green-500/20 px-8 py-4 rounded-2xl">
                <span className="text-[10px] tracking-[0.2em] uppercase text-green-400 block mb-1">Order Confirmed</span>
                <span className="text-lg font-mono font-bold text-white tracking-widest">{txRef}</span>
                {amountLabel && <span className="block text-sm text-gray-400 mt-1">{amountLabel}</span>}
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Thank you for trusting Hyssop Herbs &amp; Wellness. Your organic remedies are being prepared
                and we'll contact you shortly to arrange delivery.
              </p>
              <Link to="/shop"
                className="mt-2 px-8 py-3.5 bg-[#C6FF1A] text-[#0b1f1a] font-bold text-sm rounded-full cursor-pointer transition-all hover:bg-[#d4ff4d] active:scale-95 flex items-center gap-2">
                <FaShoppingBag className="text-xs" /> Continue Shopping
              </Link>
            </div>
          )}

          {(view === "failed" || view === "expired" || view === "gaveup" || view === "notfound") && (
            <div className="flex flex-col items-center gap-6">
              <FaTimesCircle className="text-6xl text-red-400/80" />
              <h1 className="text-3xl md:text-4xl font-serif text-white">
                {view === "expired" ? "Payment Window Expired" : "Payment Not Completed"}
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                {txRef ? (
                  <>Order <span className="font-mono text-[#C6FF1A]">{txRef}</span>{amountLabel ? <> · {amountLabel}</> : null}.<br /></>
                ) : null}
                No payment was received{view === "expired" ? " within the 1-hour window" : ""}.
                Your order is safe — you can complete it with us directly on WhatsApp.
              </p>
              <a href={waFallbackUrl} target="_blank" rel="noopener noreferrer"
                className="mt-2 w-full max-w-xs px-8 py-4 bg-green-500 hover:bg-green-600 active:scale-[0.98] text-white font-black uppercase text-xs tracking-widest rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2">
                <FaWhatsapp /> Complete Order on WhatsApp
              </a>
              <Link to="/shop" className="text-white/40 text-[10px] uppercase tracking-widest hover:text-white transition-colors">
                ← Back to the shop
              </Link>
            </div>
          )}

        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes thankyou-breathe {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }
        @keyframes thankyou-slide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        .thankyou-breathe { animation: thankyou-breathe 3s ease-in-out infinite; }
        .thankyou-slide   { animation: thankyou-slide 1.8s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

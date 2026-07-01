import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import SEO from "../components/SEO";

const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL  ?? "";
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";
const supabase = (SUPABASE_URL && SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL")
  ? createClient(SUPABASE_URL, SUPABASE_ANON)
  : null;

type AuthMode = "signin" | "signup" | "magic";

export default function LoginPage() {
  const navigate = useNavigate();

  const [mode, setMode]         = useState<AuthMode>("signin");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [message, setMessage]   = useState<{ text: string; type: "error" | "success" } | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [isAmharic, setIsAmharic] = useState(() => localStorage.getItem("hyssop_lang") === "am");
  useEffect(() => {
    const handler = () => setIsAmharic(localStorage.getItem("hyssop_lang") === "am");
    window.addEventListener("languageChange", handler);
    return () => window.removeEventListener("languageChange", handler);
  }, []);

  // Redirect already-authenticated users
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (!supabase) {
        if (!cancelled) setCheckingSession(false);
        return;
      }
      const { data: { session } } = await supabase.auth.getSession();
      if (cancelled) return;
      if (session?.user) {
        const { data } = await supabase
          .from("profiles")
          .select("has_academy_access")
          .eq("id", session.user.id)
          .single();
        navigate(data?.has_academy_access ? "/academy-dashboard" : "/", { replace: true });
      } else {
        if (!cancelled) setCheckingSession(false);
      }
    };

    void run();
    return () => { cancelled = true; };
  }, [navigate]);

  const t = {
    en: {
      title: "Hyssop Academy",
      subtitle: "Your herbal learning sanctuary",
      signin: "Sign In",
      signup: "Create Account",
      magic: "Magic Link",
      emailLabel: "Email Address",
      passLabel: "Password",
      signinBtn: "Sign In →",
      signupBtn: "Create Account →",
      magicBtn: "Send Magic Link →",
      magicSent: "Check your email for a login link.",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      noAccess: "You're signed in but don't have academy access yet.",
      buyAccess: "Purchase Academy Access",
      orDivider: "or continue with",
    },
    am: {
      title: "ሂሶፕ አካዳሚ",
      subtitle: "የዕፅዋት ትምህርት ቤትዎ",
      signin: "ግባ",
      signup: "መለያ ፍጠር",
      magic: "ማጂክ ሊንክ",
      emailLabel: "ኢሜይል አድራሻ",
      passLabel: "የሚስጥር ቁጥር",
      signinBtn: "ግባ →",
      signupBtn: "መለያ ፍጠር →",
      magicBtn: "ማጂክ ሊንክ ላክ →",
      magicSent: "በኢሜይልዎ የገባ ሊንክ ይፈትሹ።",
      noAccount: "መለያ የለዎትም?",
      hasAccount: "መለያ አለዎት?",
      noAccess: "ተመዝግበዋል ግን የአካዳሚ ፈቃድ የለዎትም።",
      buyAccess: "የአካዳሚ ፈቃድ ይግዙ",
      orDivider: "ወይም ይቀጥሉ",
    },
  };
  const copy = isAmharic ? t.am : t.en;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    if (!supabase) {
      setMessage({ text: "Supabase not configured.", type: "error" });
      setLoading(false);
      return;
    }

    try {
      if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({ email });
        if (error) throw error;
        setMessage({ text: copy.magicSent, type: "success" });
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage({ text: "Account created! Check your email to confirm.", type: "success" });
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("has_academy_access")
            .eq("id", data.user.id)
            .single();
          navigate(profile?.has_academy_access ? "/academy-dashboard" : "/login?no_access=1", { replace: true });
        }
      }
    } catch (err) {
      setMessage({ text: err instanceof Error ? err.message : "Something went wrong.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const noAccess = typeof window !== "undefined" && window.location.search.includes("no_access=1");

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#061411] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#061411] text-white font-sans flex items-center justify-center p-6 relative overflow-hidden selection:bg-green-500/30">
      <SEO
        title="Sign In | Hyssop Academy"
        description="Access your Hyssop Herbal Academy learning portal."
        url="https://hyssopherb.com/login"
        noindex={true}
      />

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-150 h-150 bg-green-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-emerald-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div className="bg-[#0b1f1a]/80 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl">

          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6 text-white/40 hover:text-white transition-colors text-xs uppercase tracking-widest">
              ← Back to store
            </Link>
            <div className="mx-auto w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-2xl mb-4">
              🌿
            </div>
            <h1 className="text-3xl font-serif text-white mb-1">{copy.title}</h1>
            <p className="text-gray-400 text-xs uppercase tracking-[0.2em]">{copy.subtitle}</p>
          </div>

          {/* No-access notice */}
          {noAccess && (
            <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-300 text-xs text-center">
              {copy.noAccess}
              <a
                href="https://book.stripe.com/test_28E5kw2mIgaafi51Vr8Zq00"
                target="_blank"
                rel="noreferrer"
                className="block mt-2 font-black underline hover:text-amber-200"
              >
                {copy.buyAccess} →
              </a>
            </div>
          )}

          {/* Mode tabs */}
          <div className="flex bg-white/5 rounded-2xl p-1 mb-6 gap-1">
            {(["signin", "signup", "magic"] as AuthMode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setMessage(null); }}
                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                  mode === m ? "bg-green-600 text-white shadow" : "text-white/40 hover:text-white"
                }`}
              >
                {copy[m as "signin" | "signup" | "magic"]}
              </button>
            ))}
          </div>

          {/* Feedback message */}
          {message && (
            <div className={`mb-4 px-4 py-3 rounded-xl text-xs text-center font-medium ${
              message.type === "error"
                ? "bg-red-500/10 border border-red-500/20 text-red-400"
                : "bg-green-500/10 border border-green-500/20 text-green-400"
            }`}>
              {message.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1.5">
                {copy.emailLabel}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-green-400/50 transition-all font-mono"
              />
            </div>

            {mode !== "magic" && (
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1.5">
                  {copy.passLabel}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-green-400/50 transition-all font-mono"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 mt-2 bg-linear-to-r from-green-600 to-emerald-600 hover:brightness-110 active:scale-[0.98] disabled:opacity-50 text-white font-black uppercase text-xs tracking-widest rounded-xl transition-all shadow-xl cursor-pointer"
            >
              {loading ? "Please wait..." : copy[`${mode}Btn` as "signinBtn" | "signupBtn" | "magicBtn"]}
            </button>
          </form>

          {/* Mode switcher footer */}
          <p className="text-center text-white/30 text-xs mt-6">
            {mode === "signin" ? copy.noAccount : copy.hasAccount}{" "}
            <button
              onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(null); }}
              className="text-green-400 hover:text-green-300 transition-colors font-black cursor-pointer"
            >
              {mode === "signin" ? copy.signup : copy.signin}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

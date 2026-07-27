"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Check,
  Star,
  Zap,
  Lock,
  FileText,
  BarChart2,
  Lightbulb,
  Users,
} from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import { useAuthStore } from "@/lib/store";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const FREE_HIGHLIGHTS_ID = [
  "50 generasi konten / bulan",
  "Asisten Konten, Ideasi & Storytelling",
  "Model AI: Gemini Flash",
  "Riwayat 7 hari",
  "Ekspor teks biasa",
];

const FREE_HIGHLIGHTS_EN = [
  "50 content generations / month",
  "Content Assistant, Ideation & Storytelling",
  "AI Model: Gemini Flash",
  "7-day history",
  "Plain text export",
];

const PRO_HIGHLIGHTS_ID = [
  "Semua fitur Creator Pro",
  "GPT-4o & Claude 3.5 Sonnet",
  "Analitik Kreator lengkap",
  "Creative AI Suite (Multimedia, Game)",
  "Ekspor PDF, Markdown & DOCX",
];

const PRO_HIGHLIGHTS_EN = [
  "Everything in Creator Pro",
  "GPT-4o & Claude 3.5 Sonnet",
  "Full Creator Analytics",
  "Creative AI Suite (Multimedia, Games)",
  "PDF, Markdown & DOCX export",
];

function RegisterForm() {
  const { t, language } = useTranslations();
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isID = language === "id";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.includes("@")) { setError(t.auth.invalidEmail); return; }
    if (password.length < 8) { setError(t.auth.weakPassword); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    document.cookie = "luminary-auth=1; path=/; max-age=604800; SameSite=Lax";
    login({ name: name || email.split("@")[0], email, plan: "free" });
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen bg-white dark:bg-gray-950">

      {/* ── Left: Form panel ─────────────────────────────────────────── */}
      <div className="relative flex flex-1 flex-col justify-center px-6 py-12 lg:max-w-[480px] lg:px-12 xl:px-16">

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 lg:px-12">
          <Link href="/home" className="flex items-center gap-2 group">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-luminary-gradient shadow-sm overflow-hidden">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" />
              </svg>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
            <span className="font-display text-lg font-bold bg-luminary-gradient bg-clip-text text-transparent">
              Luminary
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>

        {/* Form */}
        <div className="mt-8 w-full max-w-sm mx-auto animate-slide-up">
          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-100 dark:border-brand-800/40 px-3 py-1 mb-4">
              <Sparkles size={11} className="text-brand-500" />
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                {isID ? "Gratis selamanya · Tanpa kartu kredit" : "Free forever · No credit card"}
              </span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-gray-900 dark:text-white mb-1">
              {t.auth.registerTitle}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t.auth.registerSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full name */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                {t.auth.fullName}
              </label>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.auth.namePlaceholder}
                className={cn(
                  "w-full rounded-xl border bg-white dark:bg-gray-900 px-4 py-2.5 text-sm",
                  "text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600",
                  "border-gray-200 dark:border-white/10 focus:border-brand-400 dark:focus:border-brand-500",
                  "focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                )}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                {t.auth.email}
              </label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                required
                className={cn(
                  "w-full rounded-xl border bg-white dark:bg-gray-900 px-4 py-2.5 text-sm",
                  "text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600",
                  "border-gray-200 dark:border-white/10 focus:border-brand-400 dark:focus:border-brand-500",
                  "focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                )}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                {t.auth.password}
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.auth.passwordPlaceholder}
                  required
                  className={cn(
                    "w-full rounded-xl border bg-white dark:bg-gray-900 px-4 py-2.5 pr-10 text-sm",
                    "text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600",
                    "border-gray-200 dark:border-white/10 focus:border-brand-400 dark:focus:border-brand-500",
                    "focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {/* Password strength hint */}
              {password.length > 0 && (
                <div className="flex items-center gap-2 mt-1.5">
                  {[1, 2, 3, 4].map((seg) => (
                    <div
                      key={seg}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors",
                        password.length >= seg * 2
                          ? password.length >= 10 ? "bg-emerald-400" : "bg-brand-400"
                          : "bg-gray-100 dark:bg-white/10"
                      )}
                    />
                  ))}
                  <span className="text-[10px] text-gray-400 ml-1">
                    {password.length < 6 ? (isID ? "Lemah" : "Weak") :
                     password.length < 10 ? (isID ? "Cukup" : "Fair") :
                     (isID ? "Kuat" : "Strong")}
                  </span>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <p className="flex items-center gap-1.5 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/30 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 animate-slide-up">
                <Lock size={12} />
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full flex items-center justify-center gap-2 rounded-xl bg-luminary-gradient",
                "py-2.5 text-sm font-bold text-white shadow-md",
                "hover:opacity-90 hover:shadow-lg transition-all duration-150",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  {t.common.loading}
                </span>
              ) : (
                <>
                  {t.auth.register}
                  <ArrowRight size={14} />
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 text-xs text-gray-300 dark:text-gray-600">
              <div className="flex-1 h-px bg-gray-100 dark:bg-white/10" />
              {t.common.or}
              <div className="flex-1 h-px bg-gray-100 dark:bg-white/10" />
            </div>

            {/* Google SSO */}
            <button
              type="button"
              className={cn(
                "w-full flex items-center justify-center gap-2.5 rounded-xl border border-gray-200 dark:border-white/10",
                "bg-white dark:bg-gray-900 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300",
                "hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
              )}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              {t.auth.continueWithGoogle}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
            {t.auth.hasAccount}{" "}
            <Link
              href="/login"
              className="font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              {t.auth.loginHere}
            </Link>
          </p>
        </div>
      </div>

      {/* ── Right: Value-prop panel ───────────────────────────────────── */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gray-950">
        {/* Background */}
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#6652f740_0%,_transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#cc2ff530_0%,_transparent_60%)]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative flex flex-col justify-center px-10 xl:px-14 py-16 w-full">
          {/* Headline */}
          <div className="mb-6 animate-slide-up">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-3">
              {isID ? "Mulai gratis, upgrade kapan saja" : "Start free, upgrade anytime"}
            </p>
            <h2 className="font-display text-3xl xl:text-4xl font-extrabold text-white leading-tight mb-2">
              {isID ? (
                <><span className="text-gradient">Akun gratis</span><br />sudah termasuk banyak!</>
              ) : (
                <>Your <span className="text-gradient">free account</span><br />already includes a lot!</>
              )}
            </h2>
            <p className="text-sm text-gray-400 max-w-xs">
              {isID
                ? "Daftar sekarang dan mulai berkreasi — tidak perlu kartu kredit."
                : "Sign up now and start creating — no credit card required."}
            </p>
          </div>

          {/* Free vs Pro comparison */}
          <div className="grid grid-cols-2 gap-3 mb-8 animate-slide-up" style={{ animationDelay: "100ms" }}>
            {/* Free */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={14} className="text-gray-400" />
                <span className="text-sm font-bold text-gray-300">Free</span>
                <span className="ml-auto text-xs font-bold text-gray-400">{isID ? "Rp 0" : "$0"}</span>
              </div>
              <ul className="space-y-1.5">
                {(isID ? FREE_HIGHLIGHTS_ID : FREE_HIGHLIGHTS_EN).map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-gray-400">
                    <Check size={10} className="mt-0.5 flex-shrink-0 text-gray-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro */}
            <div className="relative rounded-2xl border border-brand-500/60 bg-brand-900/40 ring-1 ring-brand-500/30 p-4">
              <span className="absolute -top-2.5 left-3 rounded-full bg-brand-500 text-white text-[10px] font-bold px-2 py-0.5">
                {isID ? "Populer" : "Popular"}
              </span>
              <div className="flex items-center gap-2 mb-3">
                <Star size={14} className="text-brand-400 fill-brand-400" />
                <span className="text-sm font-bold text-white">Creator Pro</span>
                <span className="ml-auto text-xs font-bold text-brand-300">{isID ? "Rp 89K" : "$9"}</span>
              </div>
              <ul className="space-y-1.5">
                {(isID ? PRO_HIGHLIGHTS_ID : PRO_HIGHLIGHTS_EN).map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-gray-300">
                    <Check size={10} className="mt-0.5 flex-shrink-0 text-brand-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature icons */}
          <div className="grid grid-cols-2 gap-2 mb-8 animate-slide-up" style={{ animationDelay: "180ms" }}>
            {[
              { icon: <FileText size={14} />, label: isID ? "Asisten Konten AI" : "AI Content Assistant" },
              { icon: <BarChart2 size={14} />, label: isID ? "Analitik Kreator" : "Creator Analytics" },
              { icon: <Lightbulb size={14} />, label: isID ? "Platform Ideasi" : "Ideation Platform" },
              { icon: <Users size={14} />, label: isID ? "Kolaborasi Tim" : "Team Collaboration" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/8 text-brand-400 flex-shrink-0">
                  {item.icon}
                </span>
                <span className="text-xs text-gray-400">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 animate-slide-up"
            style={{ animationDelay: "260ms" }}
          >
            {/* Avatars */}
            <div className="flex -space-x-2">
              {["A", "B", "C", "D"].map((l, i) => (
                <div
                  key={l}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gray-950 bg-luminary-gradient text-[10px] font-bold text-white"
                  style={{ zIndex: 4 - i }}
                >
                  {l}
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-white">
                {isID ? "10.000+ kreator aktif" : "10,000+ active creators"}
              </p>
              <div className="flex items-center gap-0.5 mt-0.5">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={9} className="fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-[10px] text-gray-500 ml-1">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  );
}

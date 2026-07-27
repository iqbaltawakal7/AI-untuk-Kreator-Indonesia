"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  Users,
  Star,
  BarChart2,
  FileText,
  Lightbulb,
  Lock,
} from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import { useAuthStore } from "@/lib/store";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

// ── Right-panel feature highlights ──────────────────────────────────────────
const PLAN_FEATURES = [
  { icon: <FileText size={15} />, text: "Unlimited content generation" },
  { icon: <BarChart2 size={15} />, text: "Creator Analytics dashboard" },
  { icon: <Lightbulb size={15} />, text: "AI Ideation & Storytelling tools" },
  { icon: <Sparkles size={15} />, text: "GPT-4o, Claude 3.5 & Gemini" },
  { icon: <Users size={15} />, text: "Team collaboration workspace" },
  { icon: <Zap size={15} />, text: "Priority support 24/7" },
];

const TESTIMONIAL = {
  text: "Luminary mengubah cara saya membuat konten. Yang biasanya butuh 2 jam, sekarang selesai dalam 10 menit.",
  name: "Aisha Putri",
  role: "Content Creator · 120K followers",
};

// ── Inner component (uses useSearchParams) ────────────────────────────────────
function LoginForm() {
  const { t } = useTranslations();
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = searchParams.get("from") ?? "/dashboard";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email) { setError(t.auth.invalidEmail); return; }
    if (password.length < 8) { setError(t.auth.weakPassword); return; }

    setLoading(true);
    // Simulate async auth (replace with real API call)
    await new Promise((r) => setTimeout(r, 900));

    // Write auth cookie so middleware can verify server-side
    document.cookie = "luminary-auth=1; path=/; max-age=604800; SameSite=Lax";

    login({
      name: email.split("@")[0],
      email,
      plan: "free",
    });

    router.push(from);
  }

  return (
    <div className="flex min-h-screen bg-white dark:bg-gray-950">

      {/* ── Left: Form panel ──────────────────────────────────────────── */}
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
          {/* Heading */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-brand-900/30 border border-brand-100 dark:border-brand-800/40 px-3 py-1 mb-4">
              <Sparkles size={11} className="text-brand-500" />
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                Luminary AI Platform
              </span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-gray-900 dark:text-white mb-1">
              {t.auth.loginTitle}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t.auth.loginSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                  "w-full rounded-xl border bg-white dark:bg-gray-900 px-4 py-2.5 text-sm text-gray-900 dark:text-white",
                  "placeholder:text-gray-400 dark:placeholder:text-gray-600",
                  "border-gray-200 dark:border-white/10 focus:border-brand-400 dark:focus:border-brand-500",
                  "focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                )}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {t.auth.password}
                </label>
                <button
                  type="button"
                  className="text-xs text-brand-600 dark:text-brand-400 hover:underline"
                >
                  {t.auth.forgotPassword}
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.auth.passwordPlaceholder}
                  required
                  className={cn(
                    "w-full rounded-xl border bg-white dark:bg-gray-900 px-4 py-2.5 pr-10 text-sm text-gray-900 dark:text-white",
                    "placeholder:text-gray-400 dark:placeholder:text-gray-600",
                    "border-gray-200 dark:border-white/10 focus:border-brand-400 dark:focus:border-brand-500",
                    "focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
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
                  {t.auth.login}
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

            {/* Google SSO (UI only) */}
            <button
              type="button"
              className={cn(
                "w-full flex items-center justify-center gap-2.5 rounded-xl border border-gray-200 dark:border-white/10",
                "bg-white dark:bg-gray-900 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300",
                "hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
              )}
            >
              {/* Google icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              {t.auth.continueWithGoogle}
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
            {t.auth.noAccount}{" "}
            <Link
              href="/register"
              className="font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              {t.auth.registerHere}
            </Link>
          </p>
        </div>
      </div>

      {/* ── Right: Value-prop panel ────────────────────────────────────── */}
      <RightPanel />
    </div>
  );
}

function RightPanel() {
  const { t, language } = useTranslations();
  const isID = language === "id";

  const plans = [
    {
      name: "Free",
      price: isID ? "Rp 0" : "$0",
      highlight: false,
      features: isID
        ? ["50 generasi / bulan", "Gemini Flash", "Riwayat 7 hari"]
        : ["50 generations / month", "Gemini Flash", "7-day history"],
    },
    {
      name: "Creator Pro",
      price: isID ? "Rp 89K" : "$9",
      highlight: true,
      features: isID
        ? ["Generasi tak terbatas", "GPT-4o + Claude 3.5", "Analitik Kreator penuh", "Ekspor PDF & DOCX"]
        : ["Unlimited generations", "GPT-4o + Claude 3.5", "Full Creator Analytics", "PDF & DOCX export"],
    },
    {
      name: isID ? "Tim & Studio" : "Team & Studio",
      price: isID ? "Rp 249K" : "$29",
      highlight: false,
      features: isID
        ? ["Semua fitur Pro", "Hingga 10 anggota", "Workspace bersama", "Dukungan 12 jam"]
        : ["Everything in Pro", "Up to 10 members", "Shared workspace", "12-hour support"],
    },
  ];

  return (
    <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gray-950">
      {/* Background gradient mesh */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#6652f740_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#cc2ff530_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1d0d6220_0%,_transparent_70%)]" />
        {/* Subtle grid */}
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
        <div className="mb-8 animate-slide-up">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-3">
            {isID ? "Pilih paket terbaik untuk Anda" : "Choose the plan that fits you"}
          </p>
          <h2 className="font-display text-3xl xl:text-4xl font-extrabold text-white leading-tight">
            {isID ? (
              <>Kreativitas <span className="text-gradient">tanpa batas</span><br />dengan AI terbaik</>
            ) : (
              <>Unlimited creativity<br />with <span className="text-gradient">the best AI</span></>
            )}
          </h2>
        </div>

        {/* Mini plan cards */}
        <div className="space-y-3 mb-8 animate-slide-up" style={{ animationDelay: "100ms" }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-2xl border p-4 transition-all",
                plan.highlight
                  ? "border-brand-500/60 bg-brand-900/40 ring-1 ring-brand-500/30"
                  : "border-white/10 bg-white/5"
              )}
            >
              {plan.highlight && (
                <span className="absolute -top-2.5 left-4 rounded-full bg-brand-500 text-white text-[10px] font-bold px-2.5 py-0.5">
                  {isID ? "Paling Populer" : "Most Popular"}
                </span>
              )}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {plan.highlight ? (
                    <Star size={14} className="text-brand-400 fill-brand-400" />
                  ) : (
                    <Zap size={14} className="text-gray-400" />
                  )}
                  <span className={cn("text-sm font-bold", plan.highlight ? "text-white" : "text-gray-300")}>
                    {plan.name}
                  </span>
                </div>
                <span className={cn("text-sm font-extrabold", plan.highlight ? "text-brand-300" : "text-gray-400")}>
                  {plan.price}
                  <span className="text-xs font-normal text-gray-500 ml-0.5">/{isID ? "bln" : "mo"}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {plan.features.map((f) => (
                  <span key={f} className="flex items-center gap-1 text-xs text-gray-400">
                    <Check size={10} className={cn(plan.highlight ? "text-brand-400" : "text-gray-500")} />
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key features */}
        <div className="grid grid-cols-2 gap-2 mb-8 animate-slide-up" style={{ animationDelay: "180ms" }}>
          {PLAN_FEATURES.map((f, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-white/8 text-brand-400">
                {f.icon}
              </span>
              <span className="text-xs text-gray-400">{f.text}</span>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div
          className="rounded-2xl border border-white/10 bg-white/5 p-4 animate-slide-up"
          style={{ animationDelay: "260ms" }}
        >
          <div className="flex gap-0.5 mb-2">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={11} className="fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-xs text-gray-300 leading-relaxed mb-3 italic">
            &ldquo;{TESTIMONIAL.text}&rdquo;
          </p>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-luminary-gradient text-white text-xs font-bold">
              {TESTIMONIAL.name[0]}
            </div>
            <div>
              <p className="text-xs font-semibold text-white">{TESTIMONIAL.name}</p>
              <p className="text-[10px] text-gray-500">{TESTIMONIAL.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Wrap in Suspense for useSearchParams
export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

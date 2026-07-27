"use client";

import Link from "next/link";
import { FileText, BookOpen, Lightbulb, ArrowRight, Sparkles, Check, Star } from "lucide-react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useTranslations } from "@/i18n/useTranslations";
import { cn } from "@/lib/utils";

const FEATURE_ICONS = [
  <FileText key="ft" size={28} />,
  <BookOpen key="bo" size={28} />,
  <Lightbulb key="li" size={28} />,
];

const FEATURE_COLORS = [
  "from-brand-500 to-brand-600",
  "from-accent-500 to-accent-600",
  "from-sky-500 to-blue-600",
];

// Per-testimonial star rating (always 5 — stored separately from translations)
const TESTIMONIAL_RATINGS = [5, 5, 5];

export default function LandingPage() {
  const { t } = useTranslations();
  const { landing } = t;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* ── Navbar ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-gray-100 dark:border-white/5 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-luminary-gradient shadow-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="font-display text-xl font-bold bg-luminary-gradient bg-clip-text text-transparent">
              Luminary
            </span>
          </Link>

          {/* Nav links — desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
            <a href="#features" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {t.home.navFeatures}
            </a>
            <a href="#how-it-works" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {t.home.navHowItWorks}
            </a>
            <a href="#testimonials" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {t.home.navTestimonials}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {t.auth.login}
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-xl bg-luminary-gradient px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
            >
              {landing.hero.cta}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
        {/* Background glows */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-brand-500/10 blur-3xl" />
          <div className="absolute top-20 right-0 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 dark:border-brand-800/50 bg-brand-50 dark:bg-brand-900/20 px-4 py-1.5">
            <Sparkles size={14} className="text-brand-500" />
            <span className="text-xs font-semibold text-brand-700 dark:text-brand-300">
              {landing.hero.badge}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight mb-6">
            {landing.hero.title.split("\n").map((line, i) => (
              <span key={i} className={cn(i === 1 && "bg-luminary-gradient bg-clip-text text-transparent block")}>
                {line}{i === 0 && <br />}
              </span>
            ))}
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-gray-500 dark:text-gray-400 mb-10">
            {landing.hero.subtitle}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-2xl bg-luminary-gradient px-8 py-3.5 text-base font-bold text-white shadow-lg hover:opacity-90 hover:shadow-xl transition-all"
            >
              {landing.hero.cta}
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-2xl border border-gray-200 dark:border-white/10 px-8 py-3.5 text-base font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
            >
              {landing.hero.ctaSecondary}
            </Link>
          </div>

          {/* Social proof numbers */}
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            {[
              { value: "10K+", label: t.home.statsCreators },
              { value: "500K+", label: t.home.statsContent },
              { value: "4.9★", label: t.home.statsRating },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-2xl font-bold bg-luminary-gradient bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────── */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {landing.features.title}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              {landing.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {landing.features.items.map((feature, i) => (
              <div
                key={i}
                className="group relative rounded-3xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                {/* Icon */}
                <div
                  className={cn(
                    "mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                    FEATURE_COLORS[i]
                  )}
                >
                  {FEATURE_ICONS[i]}
                </div>

                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {t.home.startNow} <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {landing.howItWorks.title}
            </h2>
            <p className="text-gray-500 dark:text-gray-400">{landing.howItWorks.subtitle}</p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Connecting line — desktop */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px bg-gradient-to-r from-brand-200 via-accent-200 to-sky-200 dark:from-brand-800/50 dark:via-accent-800/50 dark:to-sky-800/50" aria-hidden="true" />

            {landing.howItWorks.steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                {/* Step number */}
                <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-luminary-gradient shadow-lg">
                  <span className="font-display text-3xl font-black text-white/30 absolute">{step.step}</span>
                  <div className="text-white">
                    {i === 0 ? <Lightbulb size={28} /> : i === 1 ? <FileText size={28} /> : <Sparkles size={28} />}
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.home.testimonialTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.home.testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="rounded-3xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-6 shadow-sm"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: TESTIMONIAL_RATINGS[i] }).map((_, j) => (
                    <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-luminary-gradient text-white text-sm font-bold shadow-sm">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <div className="rounded-3xl bg-luminary-gradient p-px shadow-xl">
            <div className="rounded-3xl bg-white dark:bg-gray-950 px-8 py-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {landing.cta.title}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
                {landing.cta.subtitle}
              </p>

              {/* Benefits list */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                {[t.home.benefitFree, t.home.benefitNoCard, t.home.benefitTools].map((b) => (
                  <div key={b} className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={15} className="text-green-500 flex-shrink-0" />
                    {b}
                  </div>
                ))}
              </div>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-2xl bg-luminary-gradient px-10 py-4 text-base font-bold text-white shadow-lg hover:opacity-90 hover:shadow-xl transition-all"
              >
                {landing.cta.button}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-100 dark:border-white/5 py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-luminary-gradient">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white" />
              </svg>
            </div>
            <span className="font-display font-bold text-sm bg-luminary-gradient bg-clip-text text-transparent">
              Luminary
            </span>
            <span className="text-xs text-gray-400">— {landing.footer.tagline}</span>
          </div>
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Luminary. {landing.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}

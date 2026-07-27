"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  FileText,
  BookOpen,
  Lightbulb,
  ArrowRight,
  Sparkles,
  Palette,
  Layers,
  Radio,
  Bot,
  Gamepad2,
  BarChart2,
  CreditCard,
} from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import { cn } from "@/lib/utils";

const TOOL_HREFS = [
  "/content-assistant",
  "/storytelling",
  "/ideation",
  "/ai-tools",
  "/design-tools",
  "/multimedia-experiences",
  "/interactive-media",
  "/personalized-assistants",
  "/games-virtual-worlds",
  "/creator-analytics",
  "/subscription",
];

const TOOL_GRADIENTS = [
  "from-brand-500 to-brand-600",
  "from-accent-500 to-accent-600",
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-teal-500 to-emerald-600",
  "from-pink-500 to-rose-600",
  "from-orange-500 to-amber-600",
  "from-indigo-500 to-blue-700",
  "from-green-500 to-teal-600",
  "from-cyan-500 to-sky-600",
  "from-slate-500 to-gray-600",
];

const TOOL_ICONS = [
  <FileText key="ft" size={22} />,
  <BookOpen key="bo" size={22} />,
  <Lightbulb key="li" size={22} />,
  <Sparkles key="sp" size={22} />,
  <Palette key="pa" size={22} />,
  <Layers key="la" size={22} />,
  <Radio key="ra" size={22} />,
  <Bot key="bt" size={22} />,
  <Gamepad2 key="gp" size={22} />,
  <BarChart2 key="ba" size={22} />,
  <CreditCard key="cc" size={22} />,
];

interface DashboardContentProps {
  userName: string;
}

export function DashboardContent({ userName }: DashboardContentProps) {
  const { t } = useTranslations();

  const tools = t.dashboard.tools.map((tool, i) => ({
    href: TOOL_HREFS[i],
    icon: TOOL_ICONS[i],
    gradient: TOOL_GRADIENTS[i],
    title: tool.title,
    description: tool.description,
    badge: tool.badge,
  }));

  const tips = [...t.dashboard.tips];
  const [randomTip, setRandomTip] = useState(tips[0]);
  useEffect(() => {
    setRandomTip(tips[Math.floor(Math.random() * tips.length)]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-fade-in">

      {/* ── Ambient glow orbs (decorative) ─────────────────────── */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="glow-orb absolute -top-24 -left-24 w-72 h-72 bg-brand-400/20 dark:bg-brand-500/10" />
        <div className="glow-orb absolute top-1/3 -right-32 w-96 h-96 bg-accent-400/15 dark:bg-accent-500/8" style={{ animationDelay: "1.5s" }} />
        <div className="glow-orb absolute bottom-16 left-1/3 w-64 h-64 bg-sky-400/10 dark:bg-sky-500/8" style={{ animationDelay: "3s" }} />
      </div>

      {/* ── Welcome header ─────────────────────────────────────── */}
      <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 animate-slide-up">
        <div>
          <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mb-1 flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/50">
              <Sparkles size={10} className="text-brand-500" />
            </span>
            {t.dashboard.welcomeBack} 👋
          </p>
          <h1 className="font-display text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {userName || (
              <span className="text-gradient">{t.dashboard.defaultUser}</span>
            )}
          </h1>
          <p className="mt-1.5 text-gray-500 dark:text-gray-400 text-sm">
            {t.dashboard.subtitle}
          </p>
        </div>

        {/* Quick tip — gradient border card */}
        <div className="gradient-border rounded-2xl bg-white dark:bg-gray-950 px-4 py-3 max-w-xs shadow-sm animate-slide-up" style={{ animationDelay: "150ms" }}>
          <div className="flex items-start gap-2.5">
            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-luminary-gradient animate-float">
              <Sparkles size={11} className="text-white" />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              <strong className="text-brand-600 dark:text-brand-400">Tips:</strong>{" "}
              {randomTip}
            </p>
          </div>
        </div>
      </div>

      {/* ── Section label ──────────────────────────────────────── */}
      <div className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: "200ms" }}>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-brand-200/60 dark:via-brand-800/40 to-transparent" />
        <span className="text-xs font-bold uppercase tracking-widest text-brand-500 dark:text-brand-400 flex items-center gap-1.5">
          <Sparkles size={10} />
          {t.dashboard.creatorTools}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-brand-200/60 dark:via-brand-800/40 to-transparent" />
      </div>

      {/* ── All tools — single unified staggered grid ──────────── */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 stagger-children"
      >
        {tools.map((tool, i) => (
          <ToolCard key={tool.href} tool={tool} startLabel={t.dashboard.start} index={i} />
        ))}
      </div>

      {/* ── Getting started ────────────────────────────────────── */}
      <div
        className="relative overflow-hidden rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-6 shadow-sm animate-slide-up"
        style={{ animationDelay: "400ms" }}
      >
        {/* subtle inner glow */}
        <div aria-hidden="true" className="absolute inset-0 bg-luminary-glow opacity-50 dark:opacity-30 pointer-events-none" />
        <h2 className="font-display text-base font-semibold text-gray-700 dark:text-gray-300 mb-4 relative">
          🚀 {t.dashboard.gettingStarted}
        </h2>
        <ol className="space-y-3 relative">
          {t.dashboard.steps.map((text, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-luminary-gradient text-white text-xs font-bold shadow-sm">
                {i + 1}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// ─── Tool card ──────────────────────────────────────────────────────────────
interface Tool {
  href: string;
  icon: React.ReactNode;
  gradient: string;
  title: string;
  description: string;
  badge: string | null;
}

const BADGE_COLORS: Record<string, string> = {
  "Populer":   "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  "Popular":   "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  "Baru":      "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
  "New":       "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
  "Pro":       "bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-400",
};

function ToolCard({
  tool,
  startLabel,
  index,
}: {
  tool: Tool;
  startLabel: string;
  index: number;
}) {
  const badgeClass = tool.badge ? (BADGE_COLORS[tool.badge] ?? "bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300") : "";

  return (
    <Link
      href={tool.href}
      className={cn(
        "card-glow group relative flex flex-col rounded-2xl border border-gray-100 dark:border-white/10",
        "bg-white dark:bg-gray-900 p-5 shadow-sm",
        "hover:shadow-lg hover:-translate-y-1.5 transition-all duration-200 ease-spring",
        "animate-card-in"
      )}
      style={{ animationDelay: `${index * 55}ms` }}
    >
      {/* Badge */}
      {tool.badge && (
        <span className={cn(
          "absolute top-4 right-4 rounded-full text-[10px] font-bold px-2 py-0.5",
          badgeClass
        )}>
          {tool.badge}
        </span>
      )}

      {/* Icon */}
      <div
        className={cn(
          "mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white",
          "shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-200 ease-spring",
          tool.gradient
        )}
      >
        {tool.icon}
      </div>

      {/* Text */}
      <h3 className="font-display text-sm font-bold text-gray-900 dark:text-white mb-1 leading-snug">
        {tool.title}
      </h3>
      <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed flex-1">
        {tool.description}
      </p>

      {/* CTA */}
      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
        {startLabel}
        <ArrowRight
          size={12}
          className="transition-transform duration-150 group-hover:translate-x-1"
        />
      </div>

      {/* Bottom accent line — appears on hover */}
      <div className="absolute bottom-0 left-4 right-4 h-px bg-luminary-gradient scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
    </Link>
  );
}

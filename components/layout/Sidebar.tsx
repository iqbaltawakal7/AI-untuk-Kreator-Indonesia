"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Lightbulb,
  X,
  Sparkles,
  Palette,
  Layers,
  Radio,
  Bot,
  Gamepad2,
  CreditCard,
  BarChart2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslations } from "@/i18n/useTranslations";

interface NavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  group?: string;
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslations();

  const navItems: NavItem[] = [
    { href: "/dashboard",               icon: <LayoutDashboard size={17} />, label: t.nav.dashboard,              group: "main" },
    { href: "/content-assistant",       icon: <FileText size={17} />,        label: t.nav.contentAssistant,        group: "tools" },
    { href: "/storytelling",            icon: <BookOpen size={17} />,        label: t.nav.storytelling,            group: "tools" },
    { href: "/ideation",                icon: <Lightbulb size={17} />,       label: t.nav.ideation,                group: "tools" },
    { href: "/ai-tools",                icon: <Sparkles size={17} />,        label: t.nav.aiTools,                 group: "tools" },
    { href: "/design-tools",            icon: <Palette size={17} />,         label: t.nav.designTools,             group: "tools" },
    { href: "/multimedia-experiences",  icon: <Layers size={17} />,          label: t.nav.multimediaExperiences,   group: "creative" },
    { href: "/interactive-media",       icon: <Radio size={17} />,           label: t.nav.interactiveMedia,        group: "creative" },
    { href: "/personalized-assistants", icon: <Bot size={17} />,             label: t.nav.personalizedAssistants,  group: "creative" },
    { href: "/games-virtual-worlds",    icon: <Gamepad2 size={17} />,        label: t.nav.gamesVirtualWorlds,      group: "creative" },
    { href: "/creator-analytics",       icon: <BarChart2 size={17} />,       label: t.nav.creatorAnalytics,        group: "platform" },
    { href: "/subscription",            icon: <CreditCard size={17} />,      label: t.nav.subscription,            group: "platform" },
  ];

  // Group label config — keep labels minimal / untranslated for compactness
  const GROUP_LABELS: Record<string, string> = {
    tools:    "Tools",
    creative: "Creative Suite",
    platform: "Platform",
  };

  // Render items, injecting group headers before first item of each new group
  const rendered: React.ReactNode[] = [];
  let lastGroup = "";
  navItems.forEach((item) => {
    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
    if (item.group && item.group !== "main" && item.group !== lastGroup) {
      lastGroup = item.group;
      rendered.push(
        <div key={`grp-${item.group}`} className="px-3 pt-3 pb-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300 dark:text-gray-600">
            {GROUP_LABELS[item.group]}
          </span>
        </div>
      );
    } else if (item.group === "main") {
      lastGroup = "";
    }

    rendered.push(
      <Link
        key={item.href}
        href={item.href}
        onClick={onClose}
        className={cn(
          "nav-item-shimmer relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150",
          isActive
            ? "bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300"
            : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
        )}
        aria-current={isActive ? "page" : undefined}
      >
        {/* Active left accent bar */}
        {isActive && (
          <span
            className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-luminary-gradient animate-fade-in"
            aria-hidden="true"
          />
        )}

        {/* Icon */}
        <span
          className={cn(
            "flex-shrink-0 transition-colors duration-150",
            isActive
              ? "text-brand-600 dark:text-brand-400"
              : "text-gray-400 dark:text-gray-500 group-hover:text-gray-600"
          )}
        >
          {item.icon}
        </span>

        {/* Label */}
        <span className="truncate">{item.label}</span>

        {/* Active dot */}
        {isActive && (
          <span
            className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-slow"
            aria-hidden="true"
          />
        )}
      </Link>
    );
  });

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* ── Logo ────────────────────────────────────────────────── */}
      <div className="flex h-16 items-center justify-between px-5 border-b border-gray-100 dark:border-white/5">
        <Link href="/dashboard" className="flex items-center gap-2.5 group" onClick={onClose}>
          {/* Animated logo icon */}
          <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-luminary-gradient shadow-sm overflow-hidden">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="white"
              />
            </svg>
            {/* Shine sweep on hover */}
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
          <span className="font-display text-lg font-bold bg-luminary-gradient bg-clip-text text-transparent">
            Luminary
          </span>
        </Link>

        {/* Close button — mobile only */}
        <button
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 lg:hidden transition-colors"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={16} />
        </button>
      </div>

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 no-scrollbar"
        aria-label="Main navigation"
      >
        {rendered}
      </nav>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <div className="border-t border-gray-100 dark:border-white/5 p-3">
        {/* Gradient divider line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-300/40 dark:via-brand-700/30 to-transparent mb-3 -mt-1" />
        <div className="relative rounded-xl overflow-hidden bg-brand-50 dark:bg-brand-900/20 p-3">
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-luminary-glow opacity-60 dark:opacity-40 pointer-events-none"
          />
          <p className="relative text-xs font-bold text-brand-700 dark:text-brand-300 mb-1.5">
            Luminary AI
          </p>
          <div className="relative flex flex-wrap gap-1">
            {["Gemini", "GPT", "Claude"].map((name) => (
              <span
                key={name}
                className="inline-block rounded-md bg-white/70 dark:bg-white/10 border border-brand-200/60 dark:border-brand-700/40 px-1.5 py-0.5 text-[10px] font-semibold text-brand-600 dark:text-brand-400 hover:bg-white dark:hover:bg-white/15 transition-colors cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 flex-col border-r border-gray-100 dark:border-white/5 bg-white dark:bg-gray-950 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          aria-hidden="true"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        </div>
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-white dark:bg-gray-950 shadow-2xl transition-transform duration-300 ease-spring lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Mobile navigation"
      >
        {sidebarContent}
      </aside>
    </>
  );
}

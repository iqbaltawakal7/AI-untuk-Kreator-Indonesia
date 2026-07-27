"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { t } = useTranslations();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-100 dark:border-white/5 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md px-4 lg:px-6">
      {/* Left: hamburger (mobile) */}
      <button
        onClick={onMenuClick}
        className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Spacer for desktop (sidebar takes the left space) */}
      <div className="hidden lg:block" />

      {/* Right: controls */}
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeToggle />

        {/* Local indicator badge */}
        <div className="flex items-center gap-1.5 rounded-xl border border-orange-200 dark:border-orange-700/40 bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" aria-hidden="true" />
          <span className="text-xs font-semibold text-orange-700 dark:text-orange-400">
            {t.common.appName} · Local
          </span>
        </div>
      </div>
    </header>
  );
}

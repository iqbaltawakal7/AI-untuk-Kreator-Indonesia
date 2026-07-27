"use client";

import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useAppStore();

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-0.5",
        className
      )}
      role="group"
      aria-label="Language selector"
    >
      {(["id", "en"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-all",
            language === lang
              ? "bg-white dark:bg-white/10 text-brand-600 dark:text-brand-400 shadow-sm"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          )}
          aria-pressed={language === lang}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

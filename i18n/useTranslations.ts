"use client";

import { translations, type Language } from "./translations";
import { useAppStore } from "@/lib/store";

export function useTranslations() {
  const language = useAppStore((s) => s.language) as Language;
  const t = translations[language] ?? translations.id;
  return { t, language };
}

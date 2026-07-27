"use client";

import { useState } from "react";
import { Gamepad2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { ResultPanel } from "@/components/features/ResultPanel";
import { Badge } from "@/components/ui/Badge";
import { cn, truncate } from "@/lib/utils";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

type CategoryKey = "lore" | "npc" | "quest" | "asset" | "concept";

interface SavedElement {
  id: string;
  category: CategoryKey;
  prompt: string;
  result: string;
  createdAt: Date;
}

const CATEGORY_ICONS: Record<CategoryKey, string> = {
  lore: "🌍",
  npc: "🧙",
  quest: "⚔️",
  asset: "🗡️",
  concept: "🎮",
};

const CATEGORY_COLORS: Record<CategoryKey, string> = {
  lore: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  npc: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  quest: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  asset: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  concept: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
};

export default function GamesVirtualWorldsPage() {
  const { t } = useTranslations();
  const gw = t.gamesWorlds;

  const [activeCategory, setActiveCategory] = useState<CategoryKey>("lore");
  const [prompts, setPrompts] = useState<Record<CategoryKey, string>>({
    lore: "",
    npc: "",
    quest: "",
    asset: "",
    concept: "",
  });
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedElements, setSavedElements] = useState<SavedElement[]>([]);

  const categories: { key: CategoryKey; label: string }[] = [
    { key: "lore", label: gw.categories.lore },
    { key: "npc", label: gw.categories.npc },
    { key: "quest", label: gw.categories.quest },
    { key: "asset", label: gw.categories.asset },
    { key: "concept", label: gw.categories.concept },
  ];

  const placeholders: Record<CategoryKey, string> = {
    lore: gw.placeholders.lore,
    npc: gw.placeholders.npc,
    quest: gw.placeholders.quest,
    asset: gw.placeholders.asset,
    concept: gw.placeholders.concept,
  };

  async function handleGenerate() {
    const prompt = prompts[activeCategory];
    if (!prompt.trim()) {
      toast.error(gw.emptyPrompt);
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/ai/games-virtual-worlds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, category: activeCategory, modelId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Unknown error");
      setResult(data.result);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.common.tryAgain);
    } finally {
      setLoading(false);
    }
  }

  function handleSave() {
    if (!result) return;
    setSavedElements((prev) => [
      {
        id: crypto.randomUUID(),
        category: activeCategory,
        prompt: prompts[activeCategory],
        result,
        createdAt: new Date(),
      },
      ...prev,
    ]);
    toast.success(t.common.save + "!");
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <Gamepad2 size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {gw.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{gw.subtitle}</p>
        </div>
      </div>

      {/* Category selector */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
          {gw.categoryLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => {
                setActiveCategory(key);
                setResult("");
              }}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all",
                activeCategory === key
                  ? "border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600 text-brand-700 dark:text-brand-300 shadow-sm"
                  : "border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:border-gray-200 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5"
              )}
            >
              <span>{CATEGORY_ICONS[key]}</span>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: input */}
        <div className="xl:col-span-2">
          <Card>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  label={gw.promptLabel}
                  placeholder={placeholders[activeCategory]}
                  value={prompts[activeCategory]}
                  onChange={(e) =>
                    setPrompts((prev) => ({ ...prev, [activeCategory]: e.target.value }))
                  }
                  rows={6}
                />
                <ModelSelector value={modelId} onChange={setModelId} />
                <Button onClick={handleGenerate} loading={loading} size="lg" className="w-full">
                  <Gamepad2 size={16} />
                  {gw.generate}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: result */}
        <div className="xl:col-span-3">
          <ResultPanel
            result={result}
            loading={loading}
            className="min-h-[360px]"
            onSave={result ? handleSave : undefined}
          />
        </div>
      </div>

      {/* Saved elements */}
      {savedElements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{gw.savedItems}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-80 overflow-y-auto no-scrollbar">
              {savedElements.map((element) => (
                <div
                  key={element.id}
                  className="relative group rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                  onClick={() => {
                    setActiveCategory(element.category);
                    setPrompts((prev) => ({
                      ...prev,
                      [element.category]: element.prompt,
                    }));
                    setResult(element.result);
                  }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSavedElements((prev) => prev.filter((el) => el.id !== element.id));
                    }}
                    className="absolute top-2 right-2 hidden group-hover:flex h-6 w-6 items-center justify-center rounded-lg bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 shadow-sm transition-colors"
                    aria-label="Remove saved element"
                  >
                    <X size={12} />
                  </button>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">{CATEGORY_ICONS[element.category]}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                        CATEGORY_COLORS[element.category]
                      }`}
                    >
                      {element.category}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {truncate(element.prompt, 50)}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">
                    {truncate(element.result, 80)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

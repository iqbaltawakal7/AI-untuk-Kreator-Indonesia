"use client";

import { useState } from "react";
import { BookOpen, User, Map, Layers, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { useStoryStore } from "@/lib/store";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { ResultPanel } from "@/components/features/ResultPanel";
import { Badge } from "@/components/ui/Badge";
import { cn, truncate } from "@/lib/utils";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

type StoryTab = "character" | "plot" | "world";

const TAB_ICONS: Record<StoryTab, React.ReactNode> = {
  character: <User size={15} />,
  plot: <Layers size={15} />,
  world: <Map size={15} />,
};

export default function StorytellingPage() {
  const { t } = useTranslations();
  const { items, addItem, removeItem } = useStoryStore();

  const [activeTab, setActiveTab] = useState<StoryTab>("character");
  const [prompts, setPrompts] = useState<Record<StoryTab, string>>({
    character: "",
    plot: "",
    world: "",
  });
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const tabConfig: Record<StoryTab, { tabLabel: string; label: string; placeholder: string; generate: string }> = {
    character: { tabLabel: t.story.tabs.character, label: t.story.character.label, placeholder: t.story.character.placeholder, generate: t.story.character.generate },
    plot:      { tabLabel: t.story.tabs.plot,      label: t.story.plot.label,      placeholder: t.story.plot.placeholder,      generate: t.story.plot.generate },
    world:     { tabLabel: t.story.tabs.world,     label: t.story.world.label,     placeholder: t.story.world.placeholder,     generate: t.story.world.generate },
  };

  async function handleGenerate() {
    const prompt = prompts[activeTab];
    if (!prompt.trim()) {
      toast.error(t.story.emptyPrompt);
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/ai/storytelling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, type: activeTab, modelId }),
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
    addItem({
      id: crypto.randomUUID(),
      title: truncate(prompts[activeTab], 50),
      type: activeTab,
      prompt: prompts[activeTab],
      result,
      createdAt: new Date(),
    });
    toast.success(t.common.save + "!");
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <BookOpen size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {t.story.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {t.story.subtitle}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-1"
        role="tablist"
        aria-label="Story type"
      >
        {(["character", "plot", "world"] as StoryTab[]).map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => {
              setActiveTab(tab);
              setResult("");
            }}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
              activeTab === tab
                ? "bg-white dark:bg-white/10 text-brand-700 dark:text-brand-300 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            )}
          >
            {TAB_ICONS[tab]}
            {tabConfig[tab].tabLabel}
          </button>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: input */}
        <div className="xl:col-span-2">
          <Card>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  label={tabConfig[activeTab].label}
                  placeholder={tabConfig[activeTab].placeholder}
                  value={prompts[activeTab]}
                  onChange={(e) =>
                    setPrompts((prev) => ({ ...prev, [activeTab]: e.target.value }))
                  }
                  rows={6}
                />
                <ModelSelector value={modelId} onChange={setModelId} />
                <Button
                  onClick={handleGenerate}
                  loading={loading}
                  size="lg"
                  className="w-full"
                >
                  {tabConfig[activeTab].generate}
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

      {/* Saved items */}
      {items.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t.story.savedItems}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-80 overflow-y-auto no-scrollbar">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="relative group rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                  onClick={() => {
                    setActiveTab(item.type);
                    setPrompts((prev) => ({ ...prev, [item.type]: item.prompt }));
                    setResult(item.result);
                  }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeItem(item.id);
                    }}
                    className="absolute top-2 right-2 hidden group-hover:flex h-6 w-6 items-center justify-center rounded-lg bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 shadow-sm transition-colors"
                    aria-label="Remove saved item"
                  >
                    <X size={12} />
                  </button>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge variant="brand">{item.type}</Badge>
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">
                    {truncate(item.result, 80)}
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

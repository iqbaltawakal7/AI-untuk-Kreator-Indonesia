"use client";

import { useState } from "react";
import { Radio, X } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { ResultPanel } from "@/components/features/ResultPanel";
import { Badge } from "@/components/ui/Badge";
import { cn, truncate } from "@/lib/utils";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

type ModeKey = "branching" | "experience" | "dialogue";

interface SavedDesign {
  id: string;
  mode: ModeKey;
  prompt: string;
  result: string;
  createdAt: Date;
}

const MODE_ICONS: Record<ModeKey, string> = {
  branching: "🌿",
  experience: "🌐",
  dialogue: "💬",
};

export default function InteractiveMediaPage() {
  const { t } = useTranslations();
  const im = t.interactiveMedia;

  const [activeMode, setActiveMode] = useState<ModeKey>("branching");
  const [prompts, setPrompts] = useState<Record<ModeKey, string>>({
    branching: "",
    experience: "",
    dialogue: "",
  });
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);

  const modeConfig: Record<ModeKey, { label: string; placeholder: string }> = {
    branching: { label: im.promptLabel, placeholder: im.placeholders.branching },
    experience: { label: im.promptLabel, placeholder: im.placeholders.experience },
    dialogue: { label: im.promptLabel, placeholder: im.placeholders.dialogue },
  };

  const modeOptions: { key: ModeKey; label: string }[] = [
    { key: "branching", label: im.modes.branching },
    { key: "experience", label: im.modes.experience },
    { key: "dialogue", label: im.modes.dialogue },
  ];

  async function handleGenerate() {
    const prompt = prompts[activeMode];
    if (!prompt.trim()) {
      toast.error(im.emptyPrompt);
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/ai/interactive-media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, mode: activeMode, modelId }),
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
    setSavedDesigns((prev) => [
      {
        id: crypto.randomUUID(),
        mode: activeMode,
        prompt: prompts[activeMode],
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
          <Radio size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {im.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{im.subtitle}</p>
        </div>
      </div>

      {/* Mode tabs */}
      <div
        className="flex gap-1 rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-1"
        role="tablist"
        aria-label={im.modeLabel}
      >
        {modeOptions.map(({ key, label }) => (
          <button
            key={key}
            role="tab"
            aria-selected={activeMode === key}
            onClick={() => {
              setActiveMode(key);
              setResult("");
            }}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
              activeMode === key
                ? "bg-white dark:bg-white/10 text-brand-700 dark:text-brand-300 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            )}
          >
            <span>{MODE_ICONS[key]}</span>
            {label}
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
                  label={modeConfig[activeMode].label}
                  placeholder={modeConfig[activeMode].placeholder}
                  value={prompts[activeMode]}
                  onChange={(e) =>
                    setPrompts((prev) => ({ ...prev, [activeMode]: e.target.value }))
                  }
                  rows={6}
                />
                <ModelSelector value={modelId} onChange={setModelId} />
                <Button onClick={handleGenerate} loading={loading} size="lg" className="w-full">
                  {im.generate}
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

      {/* Saved designs */}
      {savedDesigns.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{im.savedItems}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-80 overflow-y-auto no-scrollbar">
              {savedDesigns.map((item) => (
                <div
                  key={item.id}
                  className="relative group rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                  onClick={() => {
                    setActiveMode(item.mode);
                    setPrompts((prev) => ({ ...prev, [item.mode]: item.prompt }));
                    setResult(item.result);
                  }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSavedDesigns((prev) => prev.filter((d) => d.id !== item.id));
                    }}
                    className="absolute top-2 right-2 hidden group-hover:flex h-6 w-6 items-center justify-center rounded-lg bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 shadow-sm transition-colors"
                    aria-label="Remove saved design"
                  >
                    <X size={12} />
                  </button>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Badge variant="brand">{item.mode}</Badge>
                    <span className="text-xs">{MODE_ICONS[item.mode]}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {truncate(item.prompt, 50)}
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

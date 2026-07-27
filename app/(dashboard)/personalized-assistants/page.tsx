"use client";

import { useState } from "react";
import { Bot, X, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { ResultPanel } from "@/components/features/ResultPanel";
import { Badge } from "@/components/ui/Badge";
import { cn, truncate } from "@/lib/utils";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

type PersonaKey = "writer" | "director" | "coach" | "editor";

interface SavedSession {
  id: string;
  persona: PersonaKey;
  goal: string;
  result: string;
  createdAt: Date;
}

const PERSONA_ICONS: Record<PersonaKey, string> = {
  writer: "✍️",
  director: "🎬",
  coach: "🔥",
  editor: "✂️",
};

const PERSONA_DESCRIPTIONS: Record<PersonaKey, { id: string; en: string }> = {
  writer: {
    id: "Mitra yang memahami suaramu dan membantu mengembangkan gaya tulisan unikmu.",
    en: "A partner who understands your voice and helps develop your unique writing style.",
  },
  director: {
    id: "Sutradara kreatif yang melihat visi besarmu dan memberi arah strategis.",
    en: "A creative director who sees your big vision and provides strategic direction.",
  },
  coach: {
    id: "Pelatih ide yang membuka pikiran dan mendorongmu melampaui batas kreatif.",
    en: "An idea coach who unlocks your thinking and pushes you beyond creative limits.",
  },
  editor: {
    id: "Editor tajam yang menguatkan pekerjaanmu tanpa menghilangkan jiwa kreatifmu.",
    en: "A sharp editor who strengthens your work without losing your creative soul.",
  },
};

export default function PersonalizedAssistantsPage() {
  const { t } = useTranslations();
  const pa = t.personalizedAssistants;

  const [activePersona, setActivePersona] = useState<PersonaKey>("writer");
  const [goal, setGoal] = useState("");
  const [styleContext, setStyleContext] = useState("");
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedSessions, setSavedSessions] = useState<SavedSession[]>([]);

  const personas: { key: PersonaKey; label: string }[] = [
    { key: "writer", label: pa.personas.writer },
    { key: "director", label: pa.personas.director },
    { key: "coach", label: pa.personas.coach },
    { key: "editor", label: pa.personas.editor },
  ];

  async function handleGenerate() {
    if (!goal.trim()) {
      toast.error(pa.emptyPrompt);
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/ai/personalized-assistants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, styleContext, persona: activePersona, modelId }),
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
    setSavedSessions((prev) => [
      {
        id: crypto.randomUUID(),
        persona: activePersona,
        goal,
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
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {pa.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{pa.subtitle}</p>
        </div>
      </div>

      {/* Persona selector cards */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
          {pa.personaLabel}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {personas.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => {
                setActivePersona(key);
                setResult("");
              }}
              className={cn(
                "flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-medium transition-all",
                activePersona === key
                  ? "border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600 text-brand-700 dark:text-brand-300 shadow-sm"
                  : "border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:border-gray-200 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5"
              )}
            >
              <span className="text-2xl">{PERSONA_ICONS[key]}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>
        {/* Active persona description */}
        <p className="mt-3 text-xs text-gray-400 dark:text-gray-500 text-center">
          {t.common.appName === "Luminary" && PERSONA_DESCRIPTIONS[activePersona].id}
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: input */}
        <div className="xl:col-span-2">
          <Card>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  label={pa.goalLabel}
                  placeholder={pa.goalPlaceholder}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  rows={4}
                />
                <Textarea
                  label={pa.contextLabel}
                  placeholder={pa.contextPlaceholder}
                  value={styleContext}
                  onChange={(e) => setStyleContext(e.target.value)}
                  rows={3}
                />
                <ModelSelector value={modelId} onChange={setModelId} />
                <Button onClick={handleGenerate} loading={loading} size="lg" className="w-full">
                  <Sparkles size={16} />
                  {pa.generate}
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
            className="min-h-[420px]"
            onSave={result ? handleSave : undefined}
          />
        </div>
      </div>

      {/* Saved sessions */}
      {savedSessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{pa.savedSessions}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-80 overflow-y-auto no-scrollbar">
              {savedSessions.map((session) => (
                <div
                  key={session.id}
                  className="relative group rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                  onClick={() => {
                    setActivePersona(session.persona);
                    setGoal(session.goal);
                    setResult(session.result);
                  }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSavedSessions((prev) => prev.filter((s) => s.id !== session.id));
                    }}
                    className="absolute top-2 right-2 hidden group-hover:flex h-6 w-6 items-center justify-center rounded-lg bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 shadow-sm transition-colors"
                    aria-label="Remove saved session"
                  >
                    <X size={12} />
                  </button>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">{PERSONA_ICONS[session.persona]}</span>
                    <Badge variant="brand">{session.persona}</Badge>
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {truncate(session.goal, 50)}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">
                    {truncate(session.result, 80)}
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

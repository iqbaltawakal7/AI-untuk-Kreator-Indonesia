"use client";

import { useState } from "react";
import { FileText, Clock, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { useContentStore } from "@/lib/store";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { ResultPanel } from "@/components/features/ResultPanel";
import { Badge } from "@/components/ui/Badge";
import { truncate } from "@/lib/utils";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

export default function ContentAssistantPage() {
  const { t, language } = useTranslations();
  const { history, addItem, clearHistory } = useContentStore();

  const [prompt, setPrompt] = useState("");
  const [type, setType] = useState("caption");
  const [tone, setTone] = useState("casual");
  const [outputLang, setOutputLang] = useState<"id" | "en">(language as "id" | "en");
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const typeOptions = Object.entries(t.content.types).map(([value, label]) => ({ value, label }));
  const toneOptions = Object.entries(t.content.tones).map(([value, label]) => ({ value, label }));
  const langOptions = [
    { value: "id", label: "Bahasa Indonesia" },
    { value: "en", label: "English" },
  ];

  async function handleGenerate() {
    if (!prompt.trim()) {
      toast.error(t.content.emptyPrompt);
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/ai/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, type, tone, language: outputLang, modelId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Unknown error");
      }

      setResult(data.result);

      addItem({
        id: crypto.randomUUID(),
        prompt,
        result: data.result,
        tone,
        type,
        createdAt: new Date(),
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.common.tryAgain);
    } finally {
      setLoading(false);
    }
  }

  function loadFromHistory(item: (typeof history)[number]) {
    setPrompt(item.prompt);
    setType(item.type);
    setTone(item.tone);
    setResult(item.result);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <FileText size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {t.content.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {t.content.subtitle}
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: controls */}
        <div className="xl:col-span-2 space-y-4">
          <Card>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  label={t.content.promptLabel}
                  placeholder={t.content.promptPlaceholder}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={5}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Select
                    label={t.content.typeLabel}
                    options={typeOptions}
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  />
                  <Select
                    label={t.content.toneLabel}
                    options={toneOptions}
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  />
                </div>

                <Select
                  label={t.content.languageLabel}
                  options={langOptions}
                  value={outputLang}
                  onChange={(e) => setOutputLang(e.target.value as "id" | "en")}
                />

                <ModelSelector value={modelId} onChange={setModelId} />

                <Button
                  onClick={handleGenerate}
                  loading={loading}
                  size="lg"
                  className="w-full"
                >
                  {t.common.generate}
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
            loadingText={t.content.generating}
            className="min-h-[360px]"
          />
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock size={16} className="text-gray-400" />
                {t.content.historyTitle}
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={clearHistory} className="text-red-500 hover:text-red-600">
                <Trash2 size={14} />
                {t.common.clear}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => loadFromHistory(item)}
                  className="w-full text-left rounded-xl border border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/3 hover:bg-gray-100 dark:hover:bg-white/5 p-3 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="brand">{item.type}</Badge>
                    <Badge>{item.tone}</Badge>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {truncate(item.prompt, 80)}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {truncate(item.result, 100)}
                  </p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

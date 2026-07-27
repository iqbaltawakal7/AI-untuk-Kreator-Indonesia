"use client";

import { useState } from "react";
import { Layers, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { ResultPanel } from "@/components/features/ResultPanel";
import { Badge } from "@/components/ui/Badge";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

type FormatKey = "concept" | "script" | "storyboard" | "prompt";

const TYPE_COLORS: Record<string, string> = {
  Audio: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  Visual: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  Video: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
};

const TOOL_LINKS: Record<string, string> = {
  "Suno AI": "https://suno.com",
  ElevenLabs: "https://elevenlabs.io",
  Midjourney: "https://www.midjourney.com",
  "Runway ML": "https://runwayml.com",
  "Luma Dream Machine": "https://lumalabs.ai/dream-machine",
  "Adobe Firefly": "https://firefly.adobe.com",
};

export default function MultimediaExperiencesPage() {
  const { t } = useTranslations();
  const m = t.multimedia;

  const [prompt, setPrompt] = useState("");
  const [format, setFormat] = useState<FormatKey>("concept");
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const formatOptions = [
    { value: "concept", label: m.formats.concept },
    { value: "script", label: m.formats.script },
    { value: "storyboard", label: m.formats.storyboard },
    { value: "prompt", label: m.formats.prompt },
  ];

  async function handleGenerate() {
    if (!prompt.trim()) {
      toast.error(m.emptyPrompt);
      return;
    }
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/ai/multimedia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, format, modelId }),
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

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <Layers size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {m.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{m.subtitle}</p>
        </div>
      </div>

      {/* Tip banner */}
      <div className="rounded-2xl border border-brand-200/50 dark:border-brand-700/30 bg-brand-50 dark:bg-brand-900/10 px-4 py-3 text-sm text-brand-700 dark:text-brand-300">
        💡 {m.tip}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        {/* Left: input */}
        <div className="xl:col-span-2">
          <Card>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  label={m.promptLabel}
                  placeholder={m.promptPlaceholder}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={5}
                />
                <Select
                  label={m.formatLabel}
                  options={formatOptions}
                  value={format}
                  onChange={(e) => setFormat(e.target.value as FormatKey)}
                />
                <ModelSelector value={modelId} onChange={setModelId} />
                <Button onClick={handleGenerate} loading={loading} size="lg" className="w-full">
                  <Layers size={16} />
                  {m.generate}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: result */}
        <div className="xl:col-span-3">
          <ResultPanel result={result} loading={loading} className="min-h-[360px]" />
        </div>
      </div>

      {/* Recommended tools */}
      <Card>
        <CardHeader>
          <CardTitle>{m.toolsTitle}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {m.tools.map((tool) => (
              <a
                key={tool.name}
                href={TOOL_LINKS[tool.name] ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-4 hover:bg-gray-100 dark:hover:bg-white/5 hover:border-gray-200 dark:hover:border-white/20 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                      {tool.name}
                    </p>
                    <span className="text-xs text-gray-400">{tool.tag}</span>
                  </div>
                  <ExternalLink
                    size={14}
                    className="flex-shrink-0 mt-0.5 text-gray-300 group-hover:text-brand-400 transition-colors"
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {tool.desc}
                </p>
                <span
                  className={`self-start rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                    TYPE_COLORS[tool.type] ?? "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tool.type}
                </span>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

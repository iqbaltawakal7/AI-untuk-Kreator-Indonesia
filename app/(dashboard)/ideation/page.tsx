"use client";

import { useState } from "react";
import { Lightbulb, Sparkles, Plus, Trash2, X, Zap } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "@/i18n/useTranslations";
import { useIdeationStore } from "@/lib/store";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { ModelSelector, DEFAULT_MODEL_ID } from "@/components/ui/ModelSelector";

const COUNT_OPTIONS = [
  { value: "5", label: "5" },
  { value: "8", label: "8" },
  { value: "12", label: "12" },
  { value: "16", label: "16" },
];

export default function IdeationPage() {
  const { t } = useTranslations();
  const { board, addIdea, removeIdea, clearBoard } = useIdeationStore();

  const [topic, setTopic] = useState("");
  const [count, setCount] = useState("8");
  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [ideas, setIdeas] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandingIdx, setExpandingIdx] = useState<number | null>(null);
  const [selectedIdeas, setSelectedIdeas] = useState<Set<number>>(new Set());

  async function fetchIdeas(mode: "generate" | "expand", existingIdea?: string) {
    if (!topic.trim()) {
      toast.error(t.ideation.emptyPrompt);
      return;
    }

    if (mode === "generate") {
      setLoading(true);
      setIdeas([]);
      setSelectedIdeas(new Set());
    } else if (existingIdea !== undefined) {
      const idx = ideas.indexOf(existingIdea);
      setExpandingIdx(idx);
    }

    try {
      const res = await fetch("/api/ai/ideation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          count: parseInt(count),
          mode,
          existingIdea,
          modelId,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Unknown error");

      if (mode === "generate") {
        setIdeas(data.ideas);
      } else {
        // Append expanded ideas after the parent
        const parentIdx = ideas.indexOf(existingIdea!);
        const newIdeas = [...ideas];
        newIdeas.splice(parentIdx + 1, 0, ...data.ideas.slice(0, 4));
        setIdeas(newIdeas);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.common.tryAgain);
    } finally {
      setLoading(false);
      setExpandingIdx(null);
    }
  }

  function toggleSelect(idx: number) {
    setSelectedIdeas((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }

  function addSelectedToBoard() {
    const selected = ideas.filter((_, i) => selectedIdeas.has(i));
    if (selected.length === 0) {
      toast.error(t.ideationExtra.selectAtLeastOne);
      return;
    }
    addIdea({
      id: crypto.randomUUID(),
      topic,
      ideas: selected,
      createdAt: new Date(),
    });
    setSelectedIdeas(new Set());
    toast.success(`${selected.length} ${t.ideation.ideaCount} ${t.ideation.addToBoard}!`);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <Lightbulb size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {t.ideation.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {t.ideation.subtitle}
          </p>
        </div>
      </div>

      {/* Top section: input + controls */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2">
          <Card>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  label={t.ideation.topicLabel}
                  placeholder={t.ideation.topicPlaceholder}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  rows={4}
                />
                <Select
                  label={t.ideation.countLabel}
                  options={COUNT_OPTIONS}
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                />
                <ModelSelector value={modelId} onChange={setModelId} />
                <Button
                  onClick={() => fetchIdeas("generate")}
                  loading={loading}
                  size="lg"
                  className="w-full"
                >
                  <Sparkles size={16} />
                  {t.ideation.generate}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ideas grid */}
        <div className="xl:col-span-3">
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16">
              <Spinner size="lg" />
              <p className="text-sm text-gray-400 animate-pulse">{t.common.generating}</p>
            </div>
          ) : ideas.length > 0 ? (
            <div className="space-y-3">
              {/* Bulk actions */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {ideas.length} {t.ideation.ideaCount}
                  {selectedIdeas.size > 0 && (
                    <span className="ml-2 text-brand-600 dark:text-brand-400">
                      · {selectedIdeas.size} dipilih
                    </span>
                  )}
                </p>
                {selectedIdeas.size > 0 && (
                  <Button variant="secondary" size="sm" onClick={addSelectedToBoard}>
                    <Plus size={14} />
                    {t.ideation.addToBoard}
                  </Button>
                )}
              </div>

              {/* Idea cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto no-scrollbar pr-1">
                {ideas.map((idea, idx) => (
                  <div
                    key={idx}
                    onClick={() => toggleSelect(idx)}
                    className={cn(
                      "group relative rounded-xl border p-3.5 cursor-pointer transition-all",
                      selectedIdeas.has(idx)
                        ? "border-brand-400 bg-brand-50 dark:bg-brand-900/20 dark:border-brand-600"
                        : "border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 hover:border-gray-200 dark:hover:border-white/20"
                    )}
                  >
                    {/* Select indicator */}
                    <div
                      className={cn(
                        "absolute top-2.5 right-2.5 h-4 w-4 rounded-full border-2 transition-all",
                        selectedIdeas.has(idx)
                          ? "border-brand-500 bg-brand-500"
                          : "border-gray-300 dark:border-gray-600"
                      )}
                      aria-hidden="true"
                    >
                      {selectedIdeas.has(idx) && (
                        <svg className="h-full w-full text-white" viewBox="0 0 16 16" fill="currentColor">
                          <path d="M6.5 11.5L3 8l1-1 2.5 2.5 5-5 1 1z" />
                        </svg>
                      )}
                    </div>

                    <p className="text-sm text-gray-700 dark:text-gray-300 pr-6 leading-relaxed">
                      {idea}
                    </p>

                    {/* Expand button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        fetchIdeas("expand", idea);
                      }}
                      disabled={expandingIdx === idx}
                      className="mt-2 flex items-center gap-1 text-xs text-brand-500 dark:text-brand-400 hover:underline disabled:opacity-50"
                      title={t.ideation.expand}
                    >
                      {expandingIdx === idx ? (
                        <><Spinner size="sm" /> <span>...</span></>
                      ) : (
                        <><Zap size={11} /> {t.ideation.spark}</>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-900/20">
                <Lightbulb size={24} className="text-brand-400" />
              </div>
              <p className="text-sm text-gray-400 max-w-xs">
                {t.ideation.emptyBoard}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Idea Board */}
      {board.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Lightbulb size={16} className="text-brand-400" />
                {t.ideation.board}
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={clearBoard} className="text-red-500 hover:text-red-600">
                <Trash2 size={14} />
                {t.ideation.clearBoard}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto no-scrollbar">
              {board.map((item) => (
                <div key={item.id} className="rounded-xl border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/3 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {item.topic}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="brand">{item.ideas.length} ide</Badge>
                      <button
                        onClick={() => removeIdea(item.id)}
                        className="flex h-6 w-6 items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                        aria-label="Remove from board"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.ideas.map((idea, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 px-2.5 py-1.5 text-xs text-gray-600 dark:text-gray-300"
                      >
                        {idea}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

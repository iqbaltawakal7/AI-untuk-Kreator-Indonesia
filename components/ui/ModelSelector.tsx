"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Check, AlertTriangle } from "lucide-react";
import { AI_MODELS, DEFAULT_MODEL_ID, type AIModel, type AIProvider } from "@/lib/ai-provider";
import { useTranslations } from "@/i18n/useTranslations";
import { cn } from "@/lib/utils";

// ─── Styling maps ─────────────────────────────────────────────────────────────

const PROVIDER_DOT: Record<AIProvider, string> = {
  gemini: "bg-blue-500",
  openai: "bg-emerald-500",
  claude: "bg-violet-500",
  ollama: "bg-orange-500",
};


const PROVIDER_ACTIVE_BG: Record<AIProvider, string> = {
  gemini: "bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700",
  openai: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700",
  claude: "bg-violet-50 dark:bg-violet-900/20 border-violet-300 dark:border-violet-700",
  ollama: "bg-orange-50 dark:bg-orange-900/20 border-orange-300 dark:border-orange-700",
};

const TIER_BADGE: Record<string, string> = {
  lite:     "bg-gray-100 text-gray-500 dark:bg-gray-700/60 dark:text-gray-400",
  standard: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-400",
  pro:      "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-400",
  max:      "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-500",
};

const TIER_LABEL: Record<string, string> = {
  lite:     "Lite",
  standard: "Standard",
  pro:      "Pro",
  max:      "Max",
};

// ─── Provider groups ──────────────────────────────────────────────────────────

interface ProviderGroup {
  key: AIProvider;
  dotClass: string;
  models: AIModel[];
}

function buildGroups(tLabels: { geminiGroup: string; openaiGroup: string; claudeGroup: string; ollamaGroup: string }): Array<ProviderGroup & { label: string }> {
  return [
    { key: "gemini", label: tLabels.geminiGroup, dotClass: PROVIDER_DOT.gemini, models: AI_MODELS.filter((m) => m.provider === "gemini") },
    { key: "openai", label: tLabels.openaiGroup, dotClass: PROVIDER_DOT.openai, models: AI_MODELS.filter((m) => m.provider === "openai") },
    { key: "claude", label: tLabels.claudeGroup, dotClass: PROVIDER_DOT.claude,  models: AI_MODELS.filter((m) => m.provider === "claude") },
    { key: "ollama", label: tLabels.ollamaGroup, dotClass: PROVIDER_DOT.ollama,  models: AI_MODELS.filter((m) => m.provider === "ollama") },
  ];
}

// ─── Component ────────────────────────────────────────────────────────────────

interface ModelSelectorProps {
  value: string;
  onChange: (modelId: string) => void;
  className?: string;
}

export function ModelSelector({ value, onChange, className }: ModelSelectorProps) {
  const { t } = useTranslations();
  const [open, setOpen] = useState(false);

  const selected: AIModel = AI_MODELS.find((m) => m.id === value) ?? AI_MODELS[0];
  const groups = buildGroups(t.model);

  return (
    <div className={cn("space-y-1.5", className)}>
      {/* Label */}
      <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
        {t.model.label}
      </label>

      {/* Trigger — current selection */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "w-full flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-all text-left",
          "border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900",
          "hover:border-gray-300 dark:hover:border-white/20",
          open && "ring-2 ring-brand-400/40"
        )}
      >
        {/* provider dot */}
        <span className={cn("h-2 w-2 rounded-full flex-shrink-0", PROVIDER_DOT[selected.provider])} />

        <span className="flex-1 min-w-0">
          <span className="block text-sm font-medium text-gray-800 dark:text-gray-100 truncate">
            {selected.label}
          </span>
          <span className="block text-xs text-gray-400 dark:text-gray-500 truncate mt-0.5">
            {selected.description}
          </span>
        </span>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className={cn("text-xs font-semibold px-1.5 py-0.5 rounded-md", TIER_BADGE[selected.tier])}>
            {TIER_LABEL[selected.tier]}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:block">{selected.contextWindow}</span>
          {open ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
        </div>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 shadow-xl overflow-hidden">
          <div className="max-h-[420px] overflow-y-auto no-scrollbar">
            {groups.map((group, gi) => (
              <div key={group.key}>
                {/* Group header */}
                <div className={cn(
                  "sticky top-0 z-10 flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-gray-800/80 backdrop-blur-sm",
                  gi > 0 && "border-t border-gray-100 dark:border-white/5"
                )}>
                  <span className={cn("h-2 w-2 rounded-full", group.dotClass)} />
                  <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {group.label}
                  </span>
                  <span className="ml-auto text-xs text-gray-400 dark:text-gray-500">
                    {group.models.length} model
                  </span>
                </div>

                {/* Model rows */}
                {group.models.map((model) => {
                  const isActive = model.id === value;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => { onChange(model.id); setOpen(false); }}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors",
                        isActive
                          ? cn("border-l-2", PROVIDER_ACTIVE_BG[model.provider], {
                              "border-l-blue-500":    model.provider === "gemini",
                              "border-l-emerald-500": model.provider === "openai",
                              "border-l-violet-500":  model.provider === "claude",
                              "border-l-orange-500":  model.provider === "ollama",
                            })
                          : "border-l-2 border-l-transparent hover:bg-gray-50 dark:hover:bg-white/5"
                      )}
                    >
                      {/* check / empty indicator */}
                      <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center">
                        {isActive
                          ? <Check size={13} className={cn(
                              model.provider === "gemini" ? "text-blue-500" :
                              model.provider === "openai" ? "text-emerald-500" :
                              model.provider === "ollama" ? "text-orange-500" :
                              "text-violet-500"
                            )} />
                          : <span className="h-1.5 w-1.5 rounded-full bg-gray-200 dark:bg-gray-600" />
                        }
                      </span>

                      {/* name + description */}
                      <span className="flex-1 min-w-0">
                        <span className={cn(
                          "block text-sm font-medium truncate",
                          isActive ? "text-gray-900 dark:text-white" : "text-gray-700 dark:text-gray-300"
                        )}>
                          {model.label}
                        </span>
                        <span className="block text-xs text-gray-400 dark:text-gray-500 truncate mt-0.5">
                          {model.description}
                        </span>
                      </span>

                      {/* tier badge + context */}
                      <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                        <span className={cn("text-xs font-semibold px-1.5 py-0.5 rounded-md", TIER_BADGE[model.tier])}>
                          {TIER_LABEL[model.tier]}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">
                          {model.contextWindow}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Footer hint */}
          <div className="border-t border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-gray-800/60 px-3 py-2">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {AI_MODELS.length} model tersedia · Lite → Standard → Pro → Max
            </p>
          </div>
        </div>
      )}

      {/* Billing warning for OpenAI / Claude */}
      {(selected.provider === "openai" || selected.provider === "claude") && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 dark:border-amber-700/40 bg-amber-50 dark:bg-amber-900/20 px-3 py-2.5">
          <AlertTriangle size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
            {selected.provider === "openai"
              ? <>Model GPT membutuhkan kredit aktif di <a href="https://platform.openai.com/account/billing" target="_blank" rel="noopener noreferrer" className="underline font-medium">platform.openai.com</a>.</>
              : <>Model Claude membutuhkan kredit aktif di <a href="https://console.anthropic.com/settings/billing" target="_blank" rel="noopener noreferrer" className="underline font-medium">console.anthropic.com</a>.</>
            }
          </p>
        </div>
      )}
    </div>
  );
}

export default ModelSelector;
export { DEFAULT_MODEL_ID };

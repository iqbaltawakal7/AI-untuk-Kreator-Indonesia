"use client";

import { useState } from "react";
import { Copy, Check, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/Spinner";
import { useTranslations } from "@/i18n/useTranslations";

interface ResultPanelProps {
  result: string;
  loading: boolean;
  loadingText?: string;
  className?: string;
  onSave?: () => void;
}

export function ResultPanel({ result, loading, loadingText, className, onSave }: ResultPanelProps) {
  const { t } = useTranslations();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    if (!result) return;
    const blob = new Blob([result], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `luminary-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border min-h-[200px]",
        "bg-white dark:bg-gray-900",
        "border-gray-100 dark:border-white/10",
        className
      )}
    >
      {/* Toolbar */}
      {(result || loading) && (
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/10 px-4 py-2">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
            {t.content.result}
          </span>
          {result && !loading && (
            <div className="flex items-center gap-1">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Copy result"
              >
                {copied ? (
                  <><Check size={13} className="text-green-500" /> {t.common.copied}</>
                ) : (
                  <><Copy size={13} /> {t.common.copy}</>
                )}
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Download result"
              >
                <Download size={13} />
              </button>
              {onSave && (
                <button
                  onClick={onSave}
                  className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors"
                >
                  {t.common.save}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 p-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-8">
            <Spinner size="md" />
            <p className="text-sm text-gray-400 animate-pulse">
              {loadingText ?? t.common.generating}
            </p>
          </div>
        ) : result ? (
          <p className="result-prose">{result}</p>
        ) : (
          <div className="flex items-center justify-center h-full py-8">
            <p className="text-sm text-gray-300 dark:text-gray-600">
              — {t.content.result} —
            </p>
          </div>
        )}
      </div>

      {/* Word / char count */}
      {result && !loading && (
        <div className="border-t border-gray-50 dark:border-white/5 px-4 py-1.5 flex gap-4">
          <span className="text-xs text-gray-300 dark:text-gray-600">
            {result.split(/\s+/).filter(Boolean).length} {t.common.words}
          </span>
          <span className="text-xs text-gray-300 dark:text-gray-600">
            {result.length} {t.common.characters}
          </span>
        </div>
      )}
    </div>
  );
}

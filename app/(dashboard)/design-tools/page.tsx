"use client";

import { ExternalLink, Image, Video, Palette, Wand2 } from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";

// Static data that never changes with language (URLs, colours)
const TOOL_META = [
  { url: "https://www.canva.com",            iconBg: "from-teal-500 to-cyan-600",      tagColor: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" },
  { url: "https://www.adobe.com/express",    iconBg: "from-red-500 to-rose-600",       tagColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" },
  { url: "https://designer.microsoft.com",   iconBg: "from-blue-500 to-indigo-600",    tagColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  { url: "https://looka.com",                iconBg: "from-purple-500 to-violet-600",  tagColor: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" },
  { url: "https://www.capcut.com",           iconBg: "from-emerald-500 to-green-600",  tagColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
  { url: "https://invideo.io",               iconBg: "from-orange-500 to-amber-600",   tagColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" },
  { url: "https://runwayml.com",             iconBg: "from-pink-500 to-rose-600",      tagColor: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400" },
  { url: "https://pictory.ai",               iconBg: "from-sky-500 to-blue-600",       tagColor: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400" },
];

export default function DesignToolsPage() {
  const { t } = useTranslations();

  const graphicTools = t.designTools.tools.filter((tool) => tool.category === "graphic");
  const videoTools   = t.designTools.tools.filter((tool) => tool.category === "video");

  // Map tool name → meta (URL / colours) — stays stable across language switches
  const metaByName = Object.fromEntries(
    t.designTools.tools.map((tool, i) => [tool.name, TOOL_META[i]])
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <Palette size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {t.designTools.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {t.designTools.subtitle}
          </p>
        </div>
      </div>

      {/* Info banner */}
      <div className="rounded-2xl border border-brand-100 dark:border-brand-800/30 bg-brand-50 dark:bg-brand-900/20 px-5 py-4 flex items-start gap-3">
        <Wand2 size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-brand-700 dark:text-brand-300 leading-relaxed">
          <strong>Tips:</strong> {t.designTools.tip}
        </p>
      </div>

      {/* ── Graphic Design ──────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Image size={15} className="text-gray-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            {t.designTools.graphicSection}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {graphicTools.map((tool) => (
            <ToolCard
              key={tool.name}
              tool={tool}
              meta={metaByName[tool.name]}
              openLabel={t.designTools.openTool}
              bestForLabel={t.designTools.bestFor}
            />
          ))}
        </div>
      </div>

      {/* ── Video Editing ──────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Video size={15} className="text-gray-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            {t.designTools.videoSection}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {videoTools.map((tool) => (
            <ToolCard
              key={tool.name}
              tool={tool}
              meta={metaByName[tool.name]}
              openLabel={t.designTools.openTool}
              bestForLabel={t.designTools.bestFor}
            />
          ))}
        </div>
      </div>

      {/* Workflow tips */}
      <div className="rounded-2xl border border-dashed border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/2 p-6">
        <h3 className="font-display text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
          🎨 {t.designTools.workflowTitle}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { emoji: "✍️", text: t.designTools.workflowStep1 },
            { emoji: "🎨", text: t.designTools.workflowStep2 },
            { emoji: "🎬", text: t.designTools.workflowStep3 },
            { emoji: "📱", text: t.designTools.workflowStep4 },
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-2.5 rounded-xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-3">
              <span className="text-base leading-none flex-shrink-0 mt-0.5">{step.emoji}</span>
              <p className="text-sm text-gray-600 dark:text-gray-400">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ToolMeta { url: string; iconBg: string; tagColor: string; }

interface ToolCardProps {
  tool: {
    name: string;
    category: "graphic" | "video";
    description: string;
    tag: string;
    features: readonly string[];
    bestFor: string;
  };
  meta: ToolMeta;
  openLabel: string;
  bestForLabel: string;
}

function ToolCard({ tool, meta, openLabel, bestForLabel }: ToolCardProps) {
  return (
    <a
      href={meta.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br shadow-md text-white ${meta.iconBg}`}>
            {tool.category === "graphic" ? <Palette size={18} /> : <Video size={18} />}
          </div>
          <div>
            <p className="font-display text-sm font-bold text-gray-900 dark:text-white">{tool.name}</p>
            <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-0.5 ${meta.tagColor}`}>
              {tool.tag}
            </span>
          </div>
        </div>
        <ExternalLink size={14} className="text-gray-300 dark:text-gray-600 group-hover:text-brand-500 transition-colors flex-shrink-0" />
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3 flex-1">
        {tool.description}
      </p>

      {/* Best for */}
      <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mb-2">
        {bestForLabel}: <span className="text-gray-600 dark:text-gray-300 font-normal">{tool.bestFor}</span>
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {tool.features.map((f) => (
          <span key={f} className="text-xs px-2 py-1 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-500 dark:text-gray-400">
            {f}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
        {openLabel}
        <ExternalLink size={13} className="transition-transform group-hover:translate-x-0.5" />
      </div>
    </a>
  );
}

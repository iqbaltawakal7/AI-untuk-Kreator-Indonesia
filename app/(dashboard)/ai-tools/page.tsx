"use client";

import { ExternalLink, Sparkles, PenTool, Mail, MessageSquare } from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";

// Static data that never changes with language (URLs, colours, icons)
const TOOL_META = [
  {
    url: "https://chat.openai.com",
    tagColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    iconBg: "from-emerald-500 to-teal-600",
    icon: <MessageSquare size={20} className="text-white" />,
  },
  {
    url: "https://www.copy.ai",
    tagColor: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    iconBg: "from-violet-500 to-purple-600",
    icon: <PenTool size={20} className="text-white" />,
  },
  {
    url: "https://www.jasper.ai",
    tagColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    iconBg: "from-orange-500 to-rose-600",
    icon: <Sparkles size={20} className="text-white" />,
  },
  {
    url: "https://writesonic.com",
    tagColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    iconBg: "from-blue-500 to-indigo-600",
    icon: <PenTool size={20} className="text-white" />,
  },
  {
    url: "https://www.notion.so/product/ai",
    tagColor: "bg-gray-100 text-gray-700 dark:bg-gray-700/50 dark:text-gray-300",
    iconBg: "from-gray-600 to-gray-800",
    icon: <MessageSquare size={20} className="text-white" />,
  },
  {
    url: "https://www.beehiiv.com",
    tagColor: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    iconBg: "from-yellow-500 to-amber-600",
    icon: <Mail size={20} className="text-white" />,
  },
];

export default function AIToolsPage() {
  const { t } = useTranslations();

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <Sparkles size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {t.aiTools.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            {t.aiTools.subtitle}
          </p>
        </div>
      </div>

      {/* Info banner */}
      <div className="rounded-2xl border border-brand-100 dark:border-brand-800/30 bg-brand-50 dark:bg-brand-900/20 px-5 py-4 flex items-start gap-3">
        <Sparkles size={16} className="text-brand-500 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-brand-700 dark:text-brand-300 leading-relaxed">
          <strong>Tips:</strong> {t.aiTools.tip}
        </p>
      </div>

      {/* Section: Text & Content AI */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
          {t.aiTools.textSection}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {t.aiTools.tools.map((tool, idx) => {
            const meta = TOOL_META[idx];
            return (
              <a
                key={tool.name}
                href={meta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br shadow-md ${meta.iconBg}`}>
                      {meta.icon}
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-gray-900 dark:text-white">
                        {tool.name}
                      </p>
                      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-0.5 ${meta.tagColor}`}>
                        {tool.tag}
                      </span>
                    </div>
                  </div>
                  <ExternalLink size={14} className="text-gray-300 dark:text-gray-600 group-hover:text-brand-500 transition-colors flex-shrink-0" />
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1 mb-4">
                  {tool.description}
                </p>

                {/* Use cases */}
                <div className="flex flex-wrap gap-1.5">
                  {tool.useCases.map((uc) => (
                    <span key={uc} className="text-xs px-2 py-1 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-500 dark:text-gray-400">
                      {uc}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
                  {t.aiTools.openTool}
                  <ExternalLink size={13} className="transition-transform group-hover:translate-x-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Integration note */}
      <div className="rounded-2xl border border-dashed border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/2 p-6">
        <h3 className="font-display text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          💡 {t.aiTools.workflowTitle}
        </h3>
        <ol className="space-y-2.5">
          {[t.aiTools.workflowStep1, t.aiTools.workflowStep2, t.aiTools.workflowStep3, t.aiTools.workflowStep4].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30 text-xs font-bold text-brand-600 dark:text-brand-400">
                {i + 1}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  BarChart2,
  TrendingUp,
  TrendingDown,
  FileText,
  Zap,
  Lock,
  Download,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "@/i18n/useTranslations";
import { cn } from "@/lib/utils";

// ── Demo data (static — would be replaced by real API data) ─────────────────
const DEMO_METRICS = [
  { key: "totalContent" as const, value: "248", delta: "+12%", positive: true },
  { key: "totalWords" as const, value: "186K", delta: "+8%", positive: true },
  { key: "avgEngagement" as const, value: "4.7%", delta: "+0.3%", positive: true },
  { key: "growthRate" as const, value: "+18%", delta: "+5%", positive: true },
  { key: "topPlatform" as const, value: "Instagram", delta: "62% share", positive: true },
  { key: "aiToolsUsed" as const, value: "3", delta: "Gemini, GPT, Claude", positive: true },
];

const CONTENT_BREAKDOWN = [
  { key: "caption" as const, count: 98, pct: 39, color: "bg-brand-500" },
  { key: "article" as const, count: 62, pct: 25, color: "bg-violet-500" },
  { key: "script" as const, count: 47, pct: 19, color: "bg-sky-500" },
  { key: "email" as const, count: 21, pct: 8, color: "bg-teal-500" },
  { key: "story" as const, count: 13, pct: 5, color: "bg-pink-500" },
  { key: "idea" as const, count: 7, pct: 3, color: "bg-amber-500" },
];

const TOP_CONTENT = [
  {
    title: "5 Tips Konten Viral untuk Brand Lokal",
    type: "Article",
    engagement: "8.2%",
    date: "12 Jan",
    trend: true,
  },
  {
    title: "Caption IG untuk Campaign Ramadan",
    type: "Caption",
    engagement: "6.9%",
    date: "8 Jan",
    trend: true,
  },
  {
    title: "Script YouTube — Behind the Brand",
    type: "Script",
    engagement: "5.4%",
    date: "5 Jan",
    trend: false,
  },
  {
    title: "Email Newsletter Januari 2025",
    type: "Email",
    engagement: "4.8%",
    date: "3 Jan",
    trend: true,
  },
];

// Weekly bar chart data (last 8 weeks)
const WEEKLY_DATA = [42, 58, 37, 71, 65, 80, 92, 86];

export default function CreatorAnalyticsPage() {
  const { t } = useTranslations();
  const [period, setPeriod] = useState<"week" | "month" | "quarter" | "year">("month");

  // Simulate "Pro locked" state — set to false to see full dashboard
  const isLocked = false;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
            <BarChart2 size={20} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                {t.creatorAnalytics.title}
              </h1>
              <span className="rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 text-xs font-bold px-2 py-0.5">
                {t.creatorAnalytics.creatorProBadge}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400 max-w-lg">
              {t.creatorAnalytics.subtitle}
            </p>
          </div>
        </div>

        {/* Period selector & export */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as typeof period)}
            className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="week">{t.creatorAnalytics.periods.week}</option>
            <option value="month">{t.creatorAnalytics.periods.month}</option>
            <option value="quarter">{t.creatorAnalytics.periods.quarter}</option>
            <option value="year">{t.creatorAnalytics.periods.year}</option>
          </select>
          <button className="flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <Download size={14} />
            {t.creatorAnalytics.exportLabel}
          </button>
        </div>
      </div>

      {isLocked ? (
        /* ── Locked state ─────────────────────────────────────────────────── */
        <LockedState t={t.creatorAnalytics} />
      ) : (
        <>
          {/* ── Metric cards ──────────────────────────────────────────────── */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
              {t.creatorAnalytics.overviewSection}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
              {DEMO_METRICS.map((m) => (
                <MetricCard
                  key={m.key}
                  label={t.creatorAnalytics.metrics[m.key]}
                  value={m.value}
                  delta={m.delta}
                  positive={m.positive}
                />
              ))}
            </div>
          </section>

          {/* ── Content trends bar chart + breakdown ─────────────────────── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Bar chart */}
            <div className="xl:col-span-2 rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-sm font-semibold text-gray-700 dark:text-gray-300">
                  📈 {t.creatorAnalytics.trendsSection}
                </h2>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {t.creatorAnalytics.periods[period]}
                </span>
              </div>
              {/* Simple SVG bar chart */}
              <BarChart data={WEEKLY_DATA} />
              <div className="mt-3 flex justify-between text-[10px] text-gray-300 dark:text-gray-600 px-1">
                {["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"].map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </div>
            </div>

            {/* Content type breakdown */}
            <div className="rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-5 shadow-sm">
              <h2 className="font-display text-sm font-semibold text-gray-700 dark:text-gray-300 mb-5">
                📊 {t.creatorAnalytics.trendsSection}
              </h2>
              <ul className="space-y-3">
                {CONTENT_BREAKDOWN.map((item) => (
                  <li key={item.key}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        {t.creatorAnalytics.contentTypes[item.key]}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        {item.count} ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", item.color)}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Top performing content ─────────────────────────────────────── */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
              {t.creatorAnalytics.topContentSection}
            </h2>
            <div className="rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-white/10">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Konten
                    </th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">
                      Tipe
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Engagement
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">
                      Tanggal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-white/5">
                  {TOP_CONTENT.map((item, i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-white/2 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <FileText size={14} className="flex-shrink-0 text-gray-300 dark:text-gray-600" />
                          <span className="font-medium text-gray-700 dark:text-gray-300 truncate max-w-[200px]">
                            {item.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 hidden sm:table-cell">
                        <span className="text-xs rounded-full bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 px-2 py-0.5 font-medium">
                          {item.type}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {item.trend ? (
                            <TrendingUp size={13} className="text-emerald-500" />
                          ) : (
                            <TrendingDown size={13} className="text-rose-400" />
                          )}
                          <span
                            className={cn(
                              "font-semibold",
                              item.trend
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-500 dark:text-rose-400"
                            )}
                          >
                            {item.engagement}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right text-gray-400 dark:text-gray-500 hidden md:table-cell">
                        {item.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── AI Insights ───────────────────────────────────────────────── */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">
              {t.creatorAnalytics.insightsSection}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: "💡", text: t.creatorAnalytics.engagementTip, accent: "brand" },
                { icon: "📈", text: t.creatorAnalytics.growthTip, accent: "emerald" },
                { icon: "🕐", text: t.creatorAnalytics.bestTimeTip, accent: "sky" },
                { icon: "🤖", text: t.creatorAnalytics.modelUsageTip, accent: "violet" },
              ].map((ins, i) => (
                <InsightCard key={i} icon={ins.icon} text={ins.text} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function MetricCard({
  label,
  value,
  delta,
  positive,
}: {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 p-4 shadow-sm">
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 truncate">{label}</p>
      <p className="font-display text-xl font-bold text-gray-900 dark:text-white mb-1">
        {value}
      </p>
      <div className="flex items-center gap-1">
        {positive ? (
          <TrendingUp size={12} className="text-emerald-500 flex-shrink-0" />
        ) : (
          <TrendingDown size={12} className="text-rose-400 flex-shrink-0" />
        )}
        <span
          className={cn(
            "text-xs font-medium",
            positive
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-rose-500 dark:text-rose-400"
          )}
        >
          {delta}
        </span>
      </div>
    </div>
  );
}

function InsightCard({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-brand-100 dark:border-brand-800/30 bg-brand-50 dark:bg-brand-900/20 px-4 py-3.5">
      <span className="text-lg leading-none flex-shrink-0 mt-0.5">{icon}</span>
      <p className="text-sm text-brand-800 dark:text-brand-200 leading-relaxed">{text}</p>
    </div>
  );
}

function BarChart({ data }: { data: number[] }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((val, i) => {
        const heightPct = Math.round((val / max) * 100);
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
            <span className="text-[9px] text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
              {val}
            </span>
            <div
              className="w-full rounded-t-lg bg-brand-400 dark:bg-brand-500 group-hover:bg-brand-500 dark:group-hover:bg-brand-400 transition-colors"
              style={{ height: `${heightPct}%` }}
            />
          </div>
        );
      })}
    </div>
  );
}

function LockedState({
  t,
}: {
  t: {
    noDataTitle: string;
    noDataDesc: string;
    startCreating: string;
    upgradePrompt: string;
    upgradeButton: string;
    lockedFeature: string;
  };
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 gap-5">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-white/5">
        <Lock size={28} className="text-gray-400" />
      </div>
      <div>
        <h2 className="font-display text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">
          {t.noDataTitle}
        </h2>
        <p className="text-sm text-gray-400 dark:text-gray-500 max-w-sm">
          {t.noDataDesc}
        </p>
      </div>
      <p className="text-xs text-gray-400 dark:text-gray-500 max-w-xs border border-dashed border-gray-200 dark:border-white/10 rounded-xl px-4 py-3">
        <Sparkles size={12} className="inline mr-1 text-brand-400" />
        {t.lockedFeature}
      </p>
      <div className="flex items-center gap-3">
        <Link
          href="/subscription"
          className="flex items-center gap-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white px-4 py-2.5 text-sm font-semibold transition-colors shadow-md"
        >
          <Zap size={14} />
          {t.upgradeButton}
        </Link>
        <Link
          href="/content-assistant"
          className="flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400"
        >
          {t.startCreating}
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}

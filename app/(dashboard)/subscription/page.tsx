"use client";

import { useState } from "react";
import {
  CreditCard,
  Check,
  X,
  Zap,
  Users,
  ChevronDown,
  ChevronUp,
  Shield,
  Star,
} from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import { cn } from "@/lib/utils";

const PLAN_ICONS = [
  <Zap key="free" size={20} className="text-white" />,
  <Star key="pro" size={20} className="text-white" />,
  <Users key="team" size={20} className="text-white" />,
];

const PLAN_GRADIENTS = [
  "from-gray-500 to-gray-600",
  "from-brand-500 to-brand-600",
  "from-violet-500 to-purple-600",
];

export default function SubscriptionPage() {
  const { t } = useTranslations();
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const plans = t.subscription.plans;

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-luminary-gradient shadow-md">
          <CreditCard size={20} className="text-white" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            {t.subscription.title}
          </h1>
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400 max-w-xl">
            {t.subscription.subtitle}
          </p>
        </div>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-3">
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            !annual ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-gray-500"
          )}
        >
          {t.subscription.billingToggle.monthly}
        </span>
        <button
          onClick={() => setAnnual((p) => !p)}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
            annual ? "bg-brand-500" : "bg-gray-200 dark:bg-gray-700"
          )}
          role="switch"
          aria-checked={annual}
        >
          <span
            className={cn(
              "inline-block h-4 w-4 rounded-full bg-white shadow transition-transform",
              annual ? "translate-x-6" : "translate-x-1"
            )}
          />
        </button>
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            annual ? "text-gray-900 dark:text-white" : "text-gray-400 dark:text-gray-500"
          )}
        >
          {t.subscription.billingToggle.annual}
        </span>
        {annual && (
          <span className="rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold px-2.5 py-1">
            {t.subscription.billingToggle.saveLabel}
          </span>
        )}
      </div>

      {/* Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, idx) => {
          const gradient = PLAN_GRADIENTS[idx];
          const icon = PLAN_ICONS[idx];
          const price = annual ? plan.price.annual : plan.price.monthly;

          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl border p-6 transition-all duration-200",
                plan.highlighted
                  ? "border-brand-500 dark:border-brand-400 bg-white dark:bg-gray-900 shadow-xl ring-2 ring-brand-500/20"
                  : "border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 shadow-sm"
              )}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className={cn(
                      "rounded-full text-xs font-bold px-3 py-1 whitespace-nowrap",
                      plan.highlighted
                        ? "bg-brand-500 text-white"
                        : "bg-violet-500 text-white"
                    )}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-md ${gradient}`}
                >
                  {icon}
                </div>
                <div>
                  <p className="font-display text-base font-bold text-gray-900 dark:text-white">
                    {plan.name}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    {plan.description}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-1">
                <span className="font-display text-4xl font-extrabold text-gray-900 dark:text-white">
                  {price}
                </span>
                <span className="ml-1 text-sm text-gray-400 dark:text-gray-500">
                  {t.subscription.perMonth}
                </span>
              </div>
              {annual && plan.id !== "free" && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mb-4">
                  {t.subscription.billedAnnually}
                </p>
              )}

              {/* CTA */}
              <button
                className={cn(
                  "mt-4 mb-6 w-full rounded-xl py-2.5 text-sm font-semibold transition-all duration-150",
                  plan.highlighted
                    ? "bg-brand-500 hover:bg-brand-600 text-white shadow-md hover:shadow-lg"
                    : "bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10"
                )}
              >
                {plan.cta}
              </button>

              {/* Divider */}
              <div className="border-t border-gray-100 dark:border-white/10 mb-4" />

              {/* Included features */}
              <ul className="space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check
                      size={15}
                      className="flex-shrink-0 mt-0.5 text-emerald-500"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {f}
                    </span>
                  </li>
                ))}
                {plan.unavailable.map((f) => (
                  <li key={f} className="flex items-start gap-2 opacity-40">
                    <X size={15} className="flex-shrink-0 mt-0.5 text-gray-400" />
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap items-center justify-center gap-6 py-2">
        {[
          { icon: <Shield size={15} />, text: "SSL Encrypted" },
          { icon: <Check size={15} />, text: "Cancel anytime" },
          { icon: <CreditCard size={15} />, text: "No hidden fees" },
        ].map((b) => (
          <div
            key={b.text}
            className="flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500"
          >
            {b.icon}
            <span>{b.text}</span>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div>
        <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-4">
          {t.subscription.faqTitle}
        </h2>
        <div className="space-y-2">
          {t.subscription.faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {faq.q}
                </span>
                {openFaq === i ? (
                  <ChevronUp size={16} className="flex-shrink-0 text-gray-400" />
                ) : (
                  <ChevronDown size={16} className="flex-shrink-0 text-gray-400" />
                )}
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

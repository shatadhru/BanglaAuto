/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeroPreviewPeek.tsx):
 * ১. আসল প্রোডাক্ট স্কেলে ইন্টারেক্টিভ ২-প্যানেল লাইভ ওয়ার্কস্পেস প্রিভিউ।
 * ২. সব ডেটা WorkspaceScenarios.ts-এর নিরাপদ স্ট্যাটিক স্যান্ডবক্স থেকে আসে,
 *    ফলে কোনো আসল API ক্রেডিট বা সার্ভার রিকোয়েস্ট খরচ হয় না।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FloatingWidgetDemo } from "@/components/hero/FloatingWidgetDemo";
import { GridCrosshair } from "@/components/hero/GridCrosshair";
import { WorkspaceBeam } from "@/components/hero/WorkspaceBeam";
import { getWorkspaceScenarios } from "@/components/hero/WorkspaceScenarios";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { getHeroCopy } from "@/lib/i18n/hero-messages";

export function HeroPreviewPeek() {
  const { language } = useLanguage();
  const copy = getHeroCopy(language);
  const scenarios = getWorkspaceScenarios(language);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = scenarios[activeIndex] ?? scenarios[0];

  return (
    <>
      <div
        id="workspace"
        className="relative z-10 mt-12 w-full border-t border-[var(--border-faint)] bg-[var(--surface-card)] sm:mt-16"
      >
        <GridCrosshair className="-left-2 -top-2" />
        <GridCrosshair className="-right-2 -top-2" />

        {/* ওয়ার্কস্পেস টপ বার ও সিনারিও সুইচার */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 py-3 sm:px-7">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--heat-100)]" />
            <span className="text-[13px] font-semibold text-[var(--ink-solid)]">
              {copy.peekDomain}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {scenarios.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                    selected ? "text-[var(--ink-solid)]" : "text-[var(--ink-64)] hover:text-[var(--ink-solid)]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="workspace-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-[8px] border border-[var(--border-faint)] bg-[var(--surface-card)] shadow-[var(--shadow-card)]"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ২-কলাম ফ্লাশ ওয়ার্কস্পেস */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-faint)] md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex flex-col gap-3.5 p-5 sm:p-7 md:col-span-7">
            <div className="max-w-[88%] self-start rounded-[12px] bg-[var(--background-lighter)] px-4 py-3 text-[14px] leading-6 text-[var(--ink-solid)]">
              {active.buyerMessage}
            </div>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-[92%] self-end rounded-[12px] border border-[var(--heat-24)] bg-[var(--heat-4)] px-4 py-3 text-[14px] leading-6 text-[var(--ink-solid)]"
            >
              {active.botReply}
            </motion.div>
          </div>

          <div className="md:col-span-5">
            <WorkspaceBeam active={active} isEn={language === "en"} />
          </div>
        </div>
      </div>

      <FloatingWidgetDemo title={copy.widgetTitle} greeting={copy.widgetGreeting} />
    </>
  );
}

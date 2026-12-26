/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - WorkspaceBeam.tsx):
 * ১. Magic UI-অনুপ্রাণিত SVG অ্যানিমেটেড ডেটা পালস বিম (motion/react)।
 * ২. শুধু ভিজ্যুয়াল সিগন্যাল ফ্লো দেখায়; কোনো নেটওয়ার্ক কল নেই।
 * ৩. useReducedMotion() দিয়ে কম-মোশন ইউজারদের জন্য স্থির রাখা হয়।
 * ============================================================
 */

"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ScenarioItem } from "@/components/hero/WorkspaceScenarios";

export function WorkspaceBeam({
  active,
  isEn,
}: {
  active: ScenarioItem;
  isEn: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col justify-between p-5 sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--ink-64)]">
            {isEn ? "Live Routing Pipeline" : "লাইভ রাউটিং পাইপলাইন"}
          </span>
          <span className="text-[13px] font-semibold tabular-nums text-[var(--heat-ink)]">
            {active.costMetric} · {active.speedMetric}
          </span>
        </div>

        {/* অ্যানিমেটেড SVG সিগন্যাল বিম */}
        <div className="my-5">
          <svg
            viewBox="0 0 360 32"
            fill="none"
            className="h-8 w-full"
            aria-hidden="true"
          >
            <line
              x1="12"
              y1="16"
              x2="348"
              y2="16"
              stroke="var(--border-loud)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {!reduceMotion && (
              <motion.line
                key={active.id}
                x1="12"
                y1="16"
                x2="96"
                y2="16"
                stroke="var(--heat-100)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ x: 0, opacity: 0.2 }}
                animate={{ x: [0, 252], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            <circle cx="12" cy="16" r="4.5" fill="var(--ink-solid)" />
            <circle cx="180" cy="16" r="5.5" fill="var(--heat-100)" />
            <circle cx="348" cy="16" r="4.5" fill="var(--ink-solid)" />
          </svg>
        </div>

        <div className="space-y-3 border-t border-[var(--border-faint)] pt-4">
          <div>
            <p className="text-[12px] text-[var(--ink-64)]">
              {isEn ? "Engine Action" : "ইঞ্জিন অ্যাকশন"}
            </p>
            <p className="mt-0.5 text-[14px] font-medium text-[var(--ink-solid)]">
              {active.engineStep}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-[var(--ink-64)]">
              {isEn ? "Matched Record" : "ম্যাচ হওয়া ডেটা"}
            </p>
            <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-[var(--ink-solid)]">
              {active.matchedItem}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

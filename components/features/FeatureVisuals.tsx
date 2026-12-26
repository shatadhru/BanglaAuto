/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - FeatureVisuals.tsx):
 * ১. সার্ভিস প্যানেলগুলোর রিড-অনলি মিনি প্রিভিউ; কোনো লাইভ API কল নেই।
 * ২. রঙের ব্যবহার WCAG AA (>= ৪.৫:১) কনট্রাস্ট মেনে সাজানো হয়েছে।
 * ============================================================
 */

"use client";

import { CheckCircle2 } from "lucide-react";
import type { FeaturesCopy } from "@/lib/i18n/features-messages";

export function RealDataChatVisual({ copy }: { copy: FeaturesCopy }) {
  const rows = [
    { name: copy.realDataProduct, state: copy.realDataStock, active: true },
    { name: "Dhakai Jamdani Saree — ৳2,850", state: "6 in stock", active: false },
    { name: "FAQ: Dhaka Delivery — ৳60", state: "Free Instant Reply", active: false },
  ];

  return (
    <div className="mt-7 overflow-hidden rounded-[12px] border border-[var(--border-faint)] bg-[var(--background-lighter)]">
      <div className="border-b border-[var(--border-faint)] px-4 py-2.5 text-[13px] font-medium text-[var(--ink-72)]">
        {copy.realDataQuestion}
      </div>
      <div className="divide-y divide-[var(--border-faint)] bg-[var(--surface-card)]">
        {rows.map((row) => (
          <div
            key={row.name}
            className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[13px] ${
              row.active ? "bg-[var(--heat-4)]" : ""
            }`}
          >
            <span className="flex items-center gap-2 font-medium tabular-nums text-[var(--ink-solid)]">
              {row.active && <CheckCircle2 className="h-4 w-4 text-[var(--forest-ink)]" aria-hidden="true" />}
              {row.name}
            </span>
            <span className={`font-medium ${row.active ? "text-[var(--forest-ink)]" : "text-[var(--ink-64)]"}`}>
              {row.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LiveChatVisual({ copy }: { copy: FeaturesCopy }) {
  return (
    <div className="mt-7 flex flex-col gap-3 rounded-[12px] border border-[var(--border-faint)] bg-[var(--background-lighter)] p-4">
      <div className="max-w-[88%] self-start rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-card)] px-3.5 py-2.5 text-[13px] leading-5 text-[var(--ink-solid)]">
        {copy.liveChatBubble1}
      </div>
      <div className="max-w-[88%] self-end rounded-[10px] bg-[var(--heat-100)] px-3.5 py-2.5 text-[13px] font-medium leading-5 text-white">
        {copy.liveChatBubble2}
      </div>
    </div>
  );
}

export function MobileAppVisual({ copy }: { copy: FeaturesCopy }) {
  return (
    <div className="mt-7 overflow-hidden rounded-t-[16px] border border-b-0 border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 pt-4">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--border-loud)]" />
      <div className="rounded-t-[10px] border border-b-0 border-[var(--heat-24)] bg-[var(--surface-card)] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-[var(--ink-solid)]">{copy.mobileAlertTitle}</span>
          <span className="h-2 w-2 rounded-full bg-[var(--heat-100)]" />
        </div>
        <p className="mt-1.5 text-[13px] tabular-nums text-[var(--ink-72)]">{copy.mobileAlertBody}</p>
      </div>
    </div>
  );
}

export function ScaleReadyVisual({ copy }: { copy: FeaturesCopy }) {
  const specs = [
    { name: copy.chipFast, meta: "Instant Speed", highlight: true },
    { name: copy.chipSmart, meta: "Natural Bangla Sales", highlight: false },
    { name: copy.chipBkash, meta: "30-Day Renewal", highlight: false },
    { name: copy.chipWidget, meta: "Ultra Fast Load", highlight: false },
  ];

  return (
    <div className="mt-7 divide-y divide-[var(--border-faint)] overflow-hidden rounded-[12px] border border-[var(--border-faint)] bg-[var(--surface-card)]">
      {specs.map((item) => (
        <div key={item.name} className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
          <span className="font-medium text-[var(--ink-solid)]">{item.name}</span>
          <span className={item.highlight ? "font-semibold text-[var(--heat-ink)]" : "text-[var(--ink-64)]"}>
            {item.meta}
          </span>
        </div>
      ))}
    </div>
  );
}

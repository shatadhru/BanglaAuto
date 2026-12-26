/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - OmnichannelSection.tsx):
 * ১. Scalvio AI-এর ইউনিফাইড অমনিচ্যানেল ইন্টিগ্রেশন শোকেস।
 * ২. সব লোগো লোকাল public/logos/ থেকে লোড হয়; কোনো ভুয়া কানেকশন
 *    স্ট্যাটাস বা লাইভ API কল নেই।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { GridCrosshair } from "@/components/hero/GridCrosshair";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { DesktopConstellation } from "@/components/omnichannel/DesktopConstellation";
import { IntegrationDetailPanel } from "@/components/omnichannel/IntegrationDetailPanel";
import { MobileHubFlow } from "@/components/omnichannel/MobileHubFlow";
import { AnimatedDividerLine } from "@/components/ui/AnimatedDividerLine";
import {
  getOmnichannelCopy,
  OMNICHANNEL_NODES,
  type IntegrationId,
} from "@/lib/i18n/omnichannel-data";

export function OmnichannelSection() {
  const { language } = useLanguage();
  const copy = getOmnichannelCopy(language);
  const [selectedId, setSelectedId] = useState<IntegrationId>("ai-assistant");
  const [hoveredId, setHoveredId] = useState<IntegrationId | null>(null);

  const selectedNode =
    OMNICHANNEL_NODES.find((n) => n.id === selectedId) ?? OMNICHANNEL_NODES[0];

  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="below-fold-section relative w-full border-t border-[var(--border-faint)] bg-[var(--background-base)]"
    >
      <AnimatedDividerLine />
      <div className="relative mx-auto w-full max-w-[1144px] border-x border-[var(--border-faint)]">
        <GridCrosshair className="hidden -left-2 -top-2 xl:flex" />
        <GridCrosshair className="hidden -right-2 -top-2 xl:flex" />

        {/* হেডার: আইব্রো + শক্তিশালী হেডলাইন + সংক্ষিপ্ত বিবরণ */}
        <div className="border-b border-[var(--border-faint)] px-5 py-12 sm:px-10 sm:py-16">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-faint)] bg-[var(--surface-card)] px-3 py-1 text-[12px] font-semibold text-[var(--heat-ink)]">
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="omni-signal-ring absolute inline-flex h-full w-full rounded-full bg-[var(--heat-100)]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--heat-100)]" />
            </span>
            <span>{copy.eyebrow}</span>
          </div>

          <h2
            id="integrations-heading"
            className={`max-w-[24ch] text-balance text-[28px] font-semibold leading-[1.16] text-[var(--ink-solid)] sm:text-[42px] ${
              language === "en" ? "tracking-[-0.03em]" : "tracking-normal"
            }`}
          >
            {copy.headlineStart}{" "}
            <span className="text-[var(--heat-100)]">{copy.headlineHighlight}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-7 text-[var(--ink-72)] sm:text-[16px]">
            {copy.subtitle}
          </p>

          {/* লাইভ সিগন্যাল লেজেন্ড ও ইন্টারঅ্যাকশন হিন্ট */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-faint)] pt-4 text-[12px] font-medium text-[var(--ink-64)]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                <span>{copy.legendInbound}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--heat-100)]" aria-hidden="true" />
                <span>{copy.legendOutbound}</span>
              </span>
            </div>
            <span className="text-[var(--ink-56)]">{copy.selectHint}</span>
          </div>
        </div>

        {/* ডেস্কটপ (lg+) অ্যানিমেটেড কনস্টেলেশন */}
        <DesktopConstellation
          language={language}
          selectedId={selectedId}
          hoveredId={hoveredId}
          onSelect={setSelectedId}
          onHover={setHoveredId}
        />

        {/* মোবাইল ও ট্যাবলেট (< lg) ডেডিকেটেড ভার্টিক্যাল হাব ফ্লো */}
        <MobileHubFlow
          language={language}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />

        {/* ইন্টারঅ্যাক্টিভ প্ল্যাটফর্ম ডিটেইল প্যানেল */}
        <IntegrationDetailPanel node={selectedNode} language={language} />
      </div>
    </section>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - FeaturesSection.tsx):
 * ১. অ্যানিমেটেড লাইন আইকন ও চলমান ডিভাইডার লাইনসহ আমাদের সার্ভিস সেকশন।
 * ২. সম্পূর্ণ স্ট্যাটিক শোকেস; কোনো ইউজার ইনপুট বা API কল নেই।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { LiveChatVisual, MobileAppVisual, RealDataChatVisual, ScaleReadyVisual } from "@/components/features/FeatureVisuals";
import { ServiceCell } from "@/components/features/ServiceCell";
import { GridCrosshair } from "@/components/hero/GridCrosshair";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { AnimatedDividerLine } from "@/components/ui/AnimatedDividerLine";
import { CreditLayersIcon, DataPulseIcon, LiveChatIcon, MobileRingIcon } from "@/components/ui/AnimatedServiceIcons";
import { getFeaturesCopy } from "@/lib/i18n/features-messages";

export function FeaturesSection() {
  const { language } = useLanguage();
  const copy = getFeaturesCopy(language);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="features" aria-labelledby="features-heading" className="relative w-full border-y border-[var(--border-faint)] bg-[var(--background-base)]">
      <AnimatedDividerLine />
      <div className="relative mx-auto w-full max-w-[1144px] border-x border-[var(--border-faint)]">
        <GridCrosshair className="-left-2 -top-2" />
        <GridCrosshair className="-right-2 -top-2" />

        <div className="border-b border-[var(--border-faint)] px-5 py-12 sm:px-10 sm:py-16">
          <div className="mb-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--heat-ink)]">
            <span className="h-2 w-2 rounded-full bg-[var(--heat-100)]" />
            <span>{copy.sectionKicker}</span>
          </div>
          <h2 id="features-heading" className="max-w-[24ch] text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--ink-solid)] sm:text-[38px]">
            {copy.sectionTitleStart}{" "}
            <span className="text-[var(--heat-100)] underline decoration-[var(--heat-48)] decoration-2 underline-offset-4">
              {copy.sectionTitleHighlight}
            </span>
          </h2>
          <p className="mt-3 max-w-[54ch] text-[16px] leading-6 text-[var(--ink-72)]">{copy.sectionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border-faint)] border-b border-[var(--border-faint)] md:grid-cols-12 md:divide-x md:divide-y-0">
          <ServiceCell
            icon={<DataPulseIcon active={hovered === "data"} />}
            iconBgClass="bg-[var(--heat-12)] text-[var(--heat-ink)]"
            tag={copy.realDataTag}
            tagTone="heat"
            title={copy.realDataTitle}
            description={copy.realDataDesc}
            visual={<RealDataChatVisual copy={copy} />}
            className="p-6 sm:p-10 md:col-span-7"
            onHoverChange={(on) => setHovered(on ? "data" : null)}
          />
          <ServiceCell
            icon={<LiveChatIcon active={hovered === "chat"} />}
            iconBgClass="bg-[color-mix(in_srgb,var(--accent-forest)_14%,transparent)] text-[var(--forest-ink)]"
            tag={copy.liveChatTag}
            tagTone="forest"
            title={copy.liveChatTitle}
            description={copy.liveChatDesc}
            visual={<LiveChatVisual copy={copy} />}
            className="p-6 sm:p-10 md:col-span-5"
            onHoverChange={(on) => setHovered(on ? "chat" : null)}
          />
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border-faint)] md:grid-cols-12 md:divide-x md:divide-y-0">
          <ServiceCell
            icon={<MobileRingIcon active={hovered === "mobile"} />}
            iconBgClass="bg-[color-mix(in_srgb,var(--accent-bluetron)_14%,transparent)] text-[var(--bluetron-ink)]"
            tag={copy.mobileTag}
            tagTone="bluetron"
            title={copy.mobileTitle}
            description={copy.mobileDesc}
            visual={<MobileAppVisual copy={copy} />}
            className="px-6 pt-6 sm:px-10 sm:pt-10 md:col-span-5"
            onHoverChange={(on) => setHovered(on ? "mobile" : null)}
          />
          <ServiceCell
            icon={<CreditLayersIcon active={hovered === "scale"} />}
            iconBgClass="bg-[color-mix(in_srgb,var(--accent-honey)_16%,transparent)] text-[var(--honey-ink)]"
            tag={copy.scaleTag}
            tagTone="honey"
            title={copy.scaleTitle}
            description={copy.scaleDesc}
            visual={<ScaleReadyVisual copy={copy} />}
            className="p-6 sm:p-10 md:col-span-7"
            onHoverChange={(on) => setHovered(on ? "scale" : null)}
          />
        </div>
      </div>
    </section>
  );
}

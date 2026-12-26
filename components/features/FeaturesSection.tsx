/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - FeaturesSection.tsx):
 * ১. অ্যাক্সেসিবল role="tablist" (Modern Web Guidance) ও কীবোর্ড
 *    অ্যারো নেভিগেশনসহ ইন্টারেক্টিভ প্রোডাক্ট শোকেস।
 * ২. সব ডেটা স্ট্যাটিক, কোনো ইউজার ইনপুট বা সার্ভার কল নেই।
 * ============================================================
 */

"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Code2, Database, MessageSquareText, Smartphone } from "lucide-react";
import {
  LiveChatPanel,
  MobileOrdersPanel,
  OneLineEmbedPanel,
  ShopDataPanel,
} from "@/components/features/CapabilityPanels";
import { GridCrosshair } from "@/components/hero/GridCrosshair";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { AnimatedDividerLine } from "@/components/ui/AnimatedDividerLine";
import { getLandingSectionsCopy } from "@/lib/i18n/landing-sections";

const tabIcons = {
  catalog: Database,
  livechat: MessageSquareText,
  mobile: Smartphone,
  embed: Code2,
} as const;

type TabId = keyof typeof tabIcons;

export function FeaturesSection() {
  const { language } = useLanguage();
  const copy = getLandingSectionsCopy(language);
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>("catalog");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeDetails = copy[activeTab];

  // কীবোর্ড ArrowLeft / ArrowRight / Home / End দিয়ে ট্যাব নেভিগেশন
  function handleTabKeyDown(event: React.KeyboardEvent, index: number) {
    const count = copy.tabs.length;
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;
    if (nextIndex === -1) return;

    event.preventDefault();
    const nextTab = copy.tabs[nextIndex];
    setActiveTab(nextTab.id as TabId);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="below-fold-section relative w-full border-t border-[var(--border-faint)] bg-[var(--background-base)]"
    >
      <AnimatedDividerLine />
      <div className="relative mx-auto w-full max-w-[1144px] border-x border-[var(--border-faint)]">
        <GridCrosshair className="hidden -left-2 -top-2 xl:flex" />
        <GridCrosshair className="hidden -right-2 -top-2 xl:flex" />

        {/* হেডিং (কোনো অপ্রয়োজনীয় কিকার/আইব্রো নেই; বাংলায় যুক্তাক্ষর স্পষ্ট রাখতে tracking-normal) */}
        <div className="border-b border-[var(--border-faint)] px-5 py-12 sm:px-10 sm:py-16">
          <h2
            id="features-heading"
            className={`max-w-[22ch] text-balance text-[28px] font-semibold leading-[1.16] text-[var(--ink-solid)] sm:text-[42px] ${
              language === "en" ? "tracking-[-0.03em]" : "tracking-normal"
            }`}
          >
            {copy.capTitleStart}{" "}
            <span className="text-[var(--heat-100)]">{copy.capTitleHighlight}</span>
          </h2>
          <p className="mt-4 max-w-[56ch] text-[16px] leading-7 text-[var(--ink-72)]">
            {copy.capSubtitle}
          </p>
        </div>

        {/* এক-সারি স্ক্রলযোগ্য ট্যাব রেল (WCAG 1.4.1 বর্ডার ইন্ডিকেটরসহ) */}
        <div
          role="tablist"
          aria-label={copy.capTitleHighlight}
          className="flex overflow-x-auto border-b border-[var(--border-faint)] bg-[var(--background-lighter)]"
        >
          {copy.tabs.map((tab, index) => {
            const Icon = tabIcons[tab.id as TabId];
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`cap-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id as TabId)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative flex min-h-[52px] shrink-0 items-center gap-2.5 border-r border-[var(--border-faint)] px-5 text-[14px] font-medium transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--heat-48)] sm:px-7 ${
                  selected
                    ? "bg-[var(--surface-card)] text-[var(--ink-solid)] after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-[var(--heat-100)]"
                    : "text-[var(--ink-64)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink-solid)]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${selected ? "text-[var(--heat-100)]" : "text-[var(--ink-56)]"}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ফ্লাশ ২-কলাম ইন্টারেক্টিভ শোকেস */}
        <div
          role="tabpanel"
          aria-labelledby={`cap-tab-${activeTab}`}
          className="grid grid-cols-1 divide-y divide-[var(--border-faint)] bg-[var(--surface-card)] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
        >
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
            <div>
              <h3
                className={`text-balance text-[22px] font-semibold leading-[1.24] text-[var(--ink-solid)] sm:text-[26px] ${
                  language === "en" ? "tracking-[-0.02em]" : "tracking-normal"
                }`}
              >
                {activeDetails.heading}
              </h3>
              <p className="mt-3 text-[15px] leading-6 text-[var(--ink-72)]">
                {activeDetails.body}
              </p>
              <ul className="mt-6 space-y-3 border-t border-[var(--border-faint)] pt-6">
                {activeDetails.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] leading-6 text-[var(--ink-88)]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--heat-100)]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-h-[380px] lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                {activeTab === "catalog" && <ShopDataPanel copy={copy.catalog} />}
                {activeTab === "livechat" && <LiveChatPanel copy={copy.livechat} />}
                {activeTab === "mobile" && <MobileOrdersPanel copy={copy.mobile} />}
                {activeTab === "embed" && <OneLineEmbedPanel copy={copy.embed} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

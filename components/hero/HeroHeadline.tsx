/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeroHeadline.tsx):
 * ১. শুধু স্ট্যাটিক অনুবাদ টেক্সট ও নিরাপদ লিংক/ড্রপডাউন দেখায়।
 * ২. প্রাইমারি রঙ ও অ্যানিমেটেড আন্ডারলাইন দিয়ে মূল বার্তা স্পষ্ট করা হয়েছে।
 * ৩. motion অ্যানিমেশন prefers-reduced-motion মেনে চলে।
 * ============================================================
 */

"use client";

import { motion } from "motion/react";
import { AiAgentDropdown } from "@/components/hero/AiAgentDropdown";
import { HeroRunningStrip } from "@/components/hero/HeroRunningStrip";
import { HeroSetupSteps } from "@/components/hero/HeroSetupSteps";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { getHeroCopy } from "@/lib/i18n/hero-messages";

export function HeroHeadline() {
  const { language } = useLanguage();
  const copy = getHeroCopy(language);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center pt-4 text-center sm:pt-8"
    >
      <h1 className="max-w-[18ch] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--ink-solid)] sm:text-[58px]">
        {copy.headlineStart}{" "}
        <span className="relative inline-block text-[var(--heat-100)]">
          {copy.headlineHighlight}
          <span
            aria-hidden="true"
            className="hero-underline-bar absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-[var(--heat-100)]"
          />
        </span>
      </h1>

      <p className="mt-5 max-w-[54ch] text-[15px] leading-7 text-[var(--ink-72)] sm:text-[17px]">
        {copy.missionLead}{" "}
        <span className="font-semibold text-[var(--heat-ink)] underline decoration-[var(--heat-48)] decoration-2 underline-offset-4">
          {copy.missionAccent}
        </span>{" "}
        {copy.missionEnd}
      </p>

      <HeroSetupSteps />

      <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
        <a
          href="#workspace"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[var(--heat-100)] px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-heat)] transition duration-200 hover:bg-[var(--heat-90)] hover:shadow-[var(--shadow-heat-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-48)]"
        >
          {copy.ctaPrimary}
        </a>
        <AiAgentDropdown />
      </div>

      <HeroRunningStrip />
    </motion.div>
  );
}

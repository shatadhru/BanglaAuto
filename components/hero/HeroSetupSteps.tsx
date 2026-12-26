/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeroSetupSteps.tsx):
 * ১. শুধু স্ট্যাটিক ৩ ধাপের সেটআপ লাইন; কোনো ইউজার ইনপুট বা ডেটা নেই।
 * ২. ছোট খেলনা-পিলের বদলে পরিষ্কার এডিটোরিয়াল টাইমলাইন ব্যবহার করা হয়েছে।
 * ============================================================
 */

"use client";

import { useLanguage } from "@/components/i18n/LanguageContext";
import { getHeroCopy } from "@/lib/i18n/hero-messages";

export function HeroSetupSteps() {
  const { language } = useLanguage();
  const copy = getHeroCopy(language);
  const stepList = [copy.stepOne, copy.stepTwo, copy.stepThree];

  return (
    <ol className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-y border-[var(--border-faint)] px-4 py-2 text-[13px] text-[var(--ink-72)] sm:gap-x-5 sm:text-[14px]">
      {stepList.map((stepLabel, index) => (
        <li key={stepLabel} className="inline-flex items-center gap-2">
          <span className="font-semibold tabular-nums text-[var(--heat-ink)]">
            0{index + 1}
          </span>
          <span className="font-medium text-[var(--ink-solid)]">{stepLabel}</span>
          {index < stepList.length - 1 && (
            <span className="ml-1 text-[var(--border-loud)] sm:ml-3" aria-hidden="true">
              /
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

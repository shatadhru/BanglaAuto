/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - PageHeading.tsx):
 * ১. শুধু স্ট্যাটিক শিরোনাম ও বাংলা/ইংরেজি বর্ণনা দেখায়; কোনো ডেটা নেই।
 * ============================================================
 */

"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/i18n/LanguageContext";

export function PageHeading({
  bn,
  en,
  subBn,
  subEn,
  right,
}: {
  bn: string;
  en: string;
  subBn?: string;
  subEn?: string;
  right?: ReactNode;
}) {
  const isEn = useLanguage().language === "en";
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink-solid)] sm:text-[28px]">{isEn ? en : bn}</h1>
        {(subBn || subEn) && <p className="mt-1 text-[14px] text-[var(--ink-72)]">{isEn ? subEn : subBn}</p>}
      </div>
      {right}
    </div>
  );
}

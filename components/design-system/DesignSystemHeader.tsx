/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - DesignSystemHeader.tsx):
 * ১. শুধু স্ট্যাটিক শিরোনাম, নেভিগেশন লিংক ও ভাষা/থিম টগল দেখায়।
 * ২. কোনো ইউজার ইনপুট বা প্রাইভেট ডেটা এখানে নেই।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function DesignSystemHeader() {
  const { text } = useLanguage();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-faint)] pb-5">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h1 className="text-[22px] font-semibold text-[var(--ink-solid)]">
            {text.designSystemTitle}
          </h1>
          <StatusBadge tone="heat">v1.0</StatusBadge>
        </div>
        <p className="text-[13px] text-[var(--ink-56)]">
          {text.designSystemSubtitle}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/"
          className="rounded-[10px] border border-[var(--border-faint)] px-3 py-2 text-[13px] text-[var(--ink-72)] transition hover:text-[var(--ink-solid)]"
        >
          {text.homeLink}
        </Link>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}

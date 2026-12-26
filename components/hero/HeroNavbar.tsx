/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeroNavbar.tsx):
 * ১. শুধু নেভিগেশন লিংক ও নিরাপদ থিম/ভাষা টগল ধারণ করে।
 * ২. কোনো অথেনটিকেশন টোকেন বা প্রাইভেট ডেটা এখানে এক্সপোজ করা হয়নি।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { Flame } from "lucide-react";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getHeroCopy } from "@/lib/i18n/hero-messages";

export function HeroNavbar() {
  const { language } = useLanguage();
  const copy = getHeroCopy(language);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-faint)] bg-[color-mix(in_srgb,var(--background-base)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1144px] items-center justify-between gap-2 border-x border-[var(--border-faint)] px-3 sm:gap-4 sm:px-6">
        <Link href="/" className="flex min-h-[44px] shrink-0 items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--heat-12)] text-[var(--heat-100)]">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[var(--ink-solid)]">
            Scalvio AI
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-[13px] font-medium text-[var(--ink-72)] md:flex">
          <a href="#integrations" className="hero-link-underline py-1.5 transition hover:text-[var(--ink-solid)]">
            {copy.navIntegrations}
          </a>
          <a href="#features" className="hero-link-underline py-1.5 transition hover:text-[var(--ink-solid)]">
            {copy.navFeatures}
          </a>
          <a href="#pricing" className="hero-link-underline py-1.5 transition hover:text-[var(--ink-solid)]">
            {copy.navPricing}
          </a>
          <Link href="/design-system" className="hero-link-underline py-1.5 transition hover:text-[var(--ink-solid)]">
            {copy.navDesign}
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden min-h-[38px] items-center rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-soft)] px-2.5 text-[12px] font-medium text-[var(--ink-solid)] transition hover:border-[var(--border-loud)] min-[380px]:inline-flex sm:px-3.5 sm:text-[13px]"
          >
            {copy.navDashboard}
          </Link>
        </div>
      </div>
    </header>
  );
}

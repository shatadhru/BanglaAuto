/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HomeContent.tsx):
 * ১. হিরো ওয়ার্কস্পেস, ইন্টারেক্টিভ সক্ষমতা, ক্রেডিট প্রাইসিং ও ফুটারের
 *    সমন্বয় করে; কোনো সিক্রেট বা সরাসরি ডেটাবেস কুয়েরি নেই।
 * ============================================================
 */

"use client";

import { FeaturesSection } from "@/components/features/FeaturesSection";
import { HeroGridBackdrop } from "@/components/hero/HeroGridBackdrop";
import { HeroHeadline } from "@/components/hero/HeroHeadline";
import { HeroNavbar } from "@/components/hero/HeroNavbar";
import { HeroPreviewPeek } from "@/components/hero/HeroPreviewPeek";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { PricingSection } from "@/components/landing/PricingSection";
import { OmnichannelSection } from "@/components/omnichannel/OmnichannelSection";

export function HomeContent() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background-base)]">
      <HeroNavbar />
      <main className="flex flex-1 flex-col">
        <section className="relative mx-auto flex w-full max-w-[1144px] flex-col justify-between overflow-hidden border-x border-[var(--border-faint)] pt-12 sm:pt-20">
          <HeroGridBackdrop />
          <div className="px-4 sm:px-8">
            <HeroHeadline />
          </div>
          <HeroPreviewPeek />
        </section>
        <OmnichannelSection />
        <FeaturesSection />
        <PricingSection />
        <LandingFooter />
      </main>
    </div>
  );
}

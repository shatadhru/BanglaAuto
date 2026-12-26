/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HomeContent.tsx):
 * ১. শুধু হিরো ও আর্কিটেকচারাল ফিচার সেকশনের সমন্বয় করে; এখানে কোনো
 *    সিক্রেট বা সরাসরি ডেটাবেস কুয়েরি নেই।
 * ২. প্রতিটি সেকশন আলাদা কম্পোনেন্টে ভাগ করা হয়েছে (<= ১০০ লাইন)।
 * ============================================================
 */

"use client";

import { FeaturesSection } from "@/components/features/FeaturesSection";
import { HeroGridBackdrop } from "@/components/hero/HeroGridBackdrop";
import { HeroHeadline } from "@/components/hero/HeroHeadline";
import { HeroNavbar } from "@/components/hero/HeroNavbar";
import { HeroPreviewPeek } from "@/components/hero/HeroPreviewPeek";

export function HomeContent() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background-base)]">
      <HeroNavbar />
      <main className="flex flex-1 flex-col pb-20 sm:pb-16">
        <section className="relative mx-auto flex w-full max-w-[1144px] flex-col justify-between overflow-hidden border-x border-[var(--border-faint)] pt-12 sm:pt-20">
          <HeroGridBackdrop />
          <div className="px-4 sm:px-8">
            <HeroHeadline />
          </div>
          <HeroPreviewPeek />
        </section>
        <FeaturesSection />
      </main>
    </div>
  );
}

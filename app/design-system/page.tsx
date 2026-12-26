/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/design-system/page.tsx):
 * ১. এটি শুধু ভিজ্যুয়াল ডিজাইন সিস্টেম দেখানোর পাবলিক ডেমো পেজ।
 * ২. এখানে কোনো প্রাইভেট ডেটাবেস কুয়েরি, ইউজার সিক্রেট বা API Key নেই।
 * ৩. পুরো পেজটি ছোট ছোট সেকশন কম্পোনেন্টে ভাগ করা হয়েছে।
 * ============================================================
 */

import { ColorSection } from "@/components/design-system/ColorSection";
import { ControlsSection } from "@/components/design-system/ControlsSection";
import { DesignSystemHeader } from "@/components/design-system/DesignSystemHeader";
import { TypeAndScaleSection } from "@/components/design-system/TypeAndScaleSection";

export default function DesignSystemPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1144px] flex-1 flex-col gap-10 px-5 py-8 sm:px-8">
      <DesignSystemHeader />
      <ColorSection />
      <ControlsSection />
      <TypeAndScaleSection />
    </main>
  );
}

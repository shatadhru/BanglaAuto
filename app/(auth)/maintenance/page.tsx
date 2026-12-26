/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/maintenance/page.tsx):
 * ১. সিস্টেম মেইনটেন্যান্স চলাকালীন নিরাপদ স্ট্যাটাস পেজ।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function MaintenancePage() {
  return (
    <AuthStatusPage
      kind="maintenance"
      titleBn="সিস্টেম আপডেট চলছে"
      titleEn="Scheduled maintenance"
      descBn="আরো দ্রুত ও নিরাপদ সেবার জন্য আমরা সিস্টেম আপডেট করছি। একটু পর আবার চেষ্টা করুন।"
      descEn="We are upgrading our systems for faster, safer performance. Please check back shortly."
      actionHref="/"
      actionBn="হোমে ফিরে যান"
      actionEn="Back to home"
    />
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/account/locked/page.tsx):
 * ১. বারবার ভুল পাসওয়ার্ড বা সন্দেহজনক চেষ্টায় অ্যাকাউন্ট লক হলে
 *    নিরাপদ রিকভারি পথ দেখায়।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function AccountLockedPage() {
  return (
    <AuthStatusPage
      kind="locked"
      titleBn="অ্যাকাউন্ট সাময়িকভাবে লক করা হয়েছে"
      titleEn="Account temporarily locked"
      descBn="অতিরিক্ত ভুল লগইন চেষ্টার কারণে নিরাপত্তা লক চালু হয়েছে। পাসওয়ার্ড রিসেট করে আনলক করুন।"
      descEn="Your account was temporarily locked after repeated sign-in attempts. Reset your password to unlock."
      actionHref="/forgot-password"
      actionBn="পাসওয়ার্ড রিসেট করুন"
      actionEn="Reset password"
    />
  );
}

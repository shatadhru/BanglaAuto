/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/account/suspended/page.tsx):
 * ১. সাসপেন্ড হওয়া অ্যাকাউন্টকে নিরাপদে ব্লক ও সাপোর্ট নির্দেশনা দেয়।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function AccountSuspendedPage() {
  return (
    <AuthStatusPage
      kind="denied"
      titleBn="অ্যাকাউন্ট সাময়িকভাবে স্থগিত"
      titleEn="Account suspended"
      descBn="নিরাপত্তা বা নীতিমালা যাচাইয়ের কারণে অ্যাকাউন্টটি স্থগিত আছে। সাপোর্টে যোগাযোগ করুন।"
      descEn="This account is currently suspended for security review. Please contact support."
      actionHref="/"
      actionBn="হোমপেজে যান"
      actionEn="Go to homepage"
    />
  );
}

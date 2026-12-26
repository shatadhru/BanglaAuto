/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/auth/rate-limited/page.tsx):
 * ১. ব্রুট-ফোর্স অ্যাটাক ঠেকাতে অতিরিক্ত রিকোয়েস্ট আটকে গেলে দেখানো হয়।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function AuthRateLimitedPage() {
  return (
    <AuthStatusPage
      kind="locked"
      titleBn="অনেকবার চেষ্টা করা হয়েছে"
      titleEn="Too many attempts"
      descBn="নিরাপত্তার জন্য কয়েক মিনিট অপেক্ষা করে তারপর আবার চেষ্টা করুন।"
      descEn="You have made too many requests. Please wait a few minutes before trying again."
    />
  );
}

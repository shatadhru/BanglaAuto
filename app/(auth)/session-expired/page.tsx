/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/session-expired/page.tsx):
 * ১. সেশন মেয়াদোত্তীর্ণ হলে নিরাপদে পুনরায় লগইন করতে বলে।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function SessionExpiredPage() {
  return (
    <AuthStatusPage
      kind="expired"
      titleBn="আপনার সেশনের মেয়াদ শেষ হয়েছে"
      titleEn="Your session has expired"
      descBn="নিরাপত্তার জন্য আপনাকে স্বয়ংক্রিয়ভাবে সাইন আউট করা হয়েছে। আবার লগইন করুন।"
      descEn="For your security, you were signed out automatically. Please sign in again."
    />
  );
}

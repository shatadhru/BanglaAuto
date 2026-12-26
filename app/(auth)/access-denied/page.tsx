/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/access-denied/page.tsx):
 * ১. অনুমোদনহীন পেজে ঢুকলে অভ্যন্তরীণ কোনো তথ্য ফাঁস না করে বাধা দেয়।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function AccessDeniedPage() {
  return (
    <AuthStatusPage
      kind="denied"
      titleBn="প্রবেশের অনুমতি নেই"
      titleEn="Access denied"
      descBn="এই পেজটি দেখার অনুমতি আপনার অ্যাকাউন্টে নেই।"
      descEn="Your account does not have permission to view this page."
      actionHref="/"
      actionBn="হোমে ফিরে যান"
      actionEn="Return home"
    />
  );
}

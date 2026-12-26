/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/auth/error/page.tsx):
 * ১. অথেনটিকেশন এরর হলে কোনো কাঁচা সার্ভার লগ না দেখিয়ে নিরাপদ বার্তা দেয়।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function AuthErrorPage() {
  return (
    <AuthStatusPage
      kind="error"
      titleBn="লগইন সম্পন্ন করা যায়নি"
      titleEn="Authentication error"
      descBn="সংযোগ বা যাচাইয়ে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
      descEn="Something went wrong while signing you in. Please try again."
    />
  );
}

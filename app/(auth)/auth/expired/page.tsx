/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/auth/expired/page.tsx):
 * ১. মেয়াদোত্তীর্ণ ওটিপি বা ম্যাজিক লিংক গ্রহণ না করে নতুন লিংক নিতে বলে।
 * ============================================================
 */

import { AuthStatusPage } from "@/components/auth/AuthStatusPage";

export default function AuthExpiredPage() {
  return (
    <AuthStatusPage
      kind="expired"
      titleBn="লিংকের মেয়াদ শেষ হয়ে গেছে"
      titleEn="Verification link expired"
      descBn="নিরাপত্তার জন্য এই লিংকটির মেয়াদ শেষ হয়েছে। অনুগ্রহ করে নতুন লিংক নিন।"
      descEn="For security, this link has expired. Please request a fresh sign-in link."
      actionHref="/magic-link"
      actionBn="নতুন লিংক নিন"
      actionEn="Request new link"
    />
  );
}

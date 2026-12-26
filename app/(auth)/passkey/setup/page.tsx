/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/passkey/setup/page.tsx):
 * ১. ব্রাউজারে WebAuthn PublicKeyCredential সাপোর্ট আছে কি না চেক করে।
 * ২. Passkey-এর চ্যালেঞ্জ ও পাবলিক কী অবশ্যই সার্ভার API/Edge Function-এ
 *    যাচাই করতে হবে — ক্লায়েন্টে কখনো ফেক চ্যালেঞ্জ তৈরি করা হয়নি।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { Fingerprint } from "lucide-react";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";

export default function PasskeySetupPage() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleStartSetup() {
    setErrorMsg("");
    setStatusMsg("");
    if (typeof window === "undefined" || !("PublicKeyCredential" in window)) {
      setErrorMsg(isEn ? "This browser does not support Passkeys." : "এই ব্রাউজারে Passkey সাপোর্ট নেই।");
      return;
    }
    const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    if (!available) {
      setErrorMsg(isEn ? "No biometric or device PIN authenticator found." : "এই ডিভাইসে ফিঙ্গারপ্রিন্ট বা Face ID পাওয়া যায়নি।");
      return;
    }
    setStatusMsg(
      isEn
        ? "Device Passkey hardware is ready. Connect the WebAuthn challenge API route after enabling Supabase tables."
        : "আপনার ডিভাইস Passkey-এর জন্য প্রস্তুত। Supabase ডেটাবেস টেবিল চালু হলে WebAuthn সার্ভার চ্যালেঞ্জ যুক্ত হবে।"
    );
  }

  return (
    <AuthShell
      title={isEn ? "Set up a Passkey" : "Passkey সেটআপ করুন"}
      subtitle={isEn ? "Sign in faster with Face ID, Touch ID, or device PIN." : "Face ID, ফিঙ্গারপ্রিন্ট বা ডিভাইস পিন দিয়ে পাসওয়ার্ড ছাড়াই লগইন করুন।"}
      footer={<Link href="/settings/security" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Back to Security" : "সিকিউরিটি সেটিংসে ফিরুন"}</Link>}
    >
      <div className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <AuthAlert tone="success" message={statusMsg} />
        <button type="button" onClick={handleStartSetup} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] cursor-pointer">
          <Fingerprint className="h-4 w-4" aria-hidden="true" />
          <span>{isEn ? "Check & create passkey" : "Passkey তৈরি শুরু করুন"}</span>
        </button>
      </div>
    </AuthShell>
  );
}

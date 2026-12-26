/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/passkey/login/page.tsx):
 * ১. ডিভাইসের WebAuthn (PublicKeyCredential) সাপোর্ট যাচাই করে।
 * ২. সার্ভার-সাইড WebAuthn চ্যালেঞ্জ ছাড়া কোনো ফেক লগইন অনুমোদন করে না।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { KeyRound } from "lucide-react";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";

export default function PasskeyLoginPage() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [infoMsg, setInfoMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handlePasskeySignIn() {
    setInfoMsg("");
    setErrorMsg("");
    if (typeof window === "undefined" || !("PublicKeyCredential" in window)) {
      setErrorMsg(isEn ? "Passkeys are not supported in this browser." : "এই ব্রাউজারে Passkey সাপোর্ট নেই।");
      return;
    }
    setInfoMsg(
      isEn
        ? "Passkey hardware detected. Use Email/Google or Magic Link until the WebAuthn server challenge endpoint is connected."
        : "ডিভাইস Passkey সাপোর্ট করে। WebAuthn সার্ভার চ্যালেঞ্জ যুক্ত হওয়া পর্যন্ত ইমেইল, Google বা Magic Link দিয়ে লগইন করুন।"
    );
  }

  return (
    <AuthShell
      title={isEn ? "Sign in with Passkey" : "Passkey দিয়ে লগইন"}
      subtitle={isEn ? "Use your device biometric key for instant phishing-resistant sign-in." : "ফিশিং-মুক্ত নিরাপদ লগইনের জন্য আপনার ডিভাইসের Passkey ব্যবহার করুন।"}
      footer={<Link href="/login" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Back to Sign in" : "সাধারণ লগইনে ফিরুন"}</Link>}
    >
      <div className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <AuthAlert tone="success" message={infoMsg} />
        <button type="button" onClick={handlePasskeySignIn} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] cursor-pointer">
          <KeyRound className="h-4 w-4" aria-hidden="true" />
          <span>{isEn ? "Continue with Passkey" : "Passkey দিয়ে চালিয়ে যান"}</span>
        </button>
      </div>
    </AuthShell>
  );
}

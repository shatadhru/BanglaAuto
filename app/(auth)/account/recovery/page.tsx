/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/account/recovery/page.tsx):
 * ১. অ্যাকাউন্ট রিকভারির জন্য ইমেইল OTP/রিসেট রিকোয়েস্ট পাঠায়।
 * ২. ইমেইল আছে কি না হ্যাকারকে জানায় না (Anti-Enumeration সুরক্ষা)।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { sendMagicLink } from "@/lib/auth/client-actions";

export default function AccountRecoveryPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleStartRecovery(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const { error } = await sendMagicLink(email);
    setLoading(false);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      return;
    }
    router.push(`/account/recovery/verify?email=${encodeURIComponent(email.trim())}`);
  }

  return (
    <AuthShell
      title={isEn ? "Recover your account" : "অ্যাকাউন্ট রিকভার করুন"}
      subtitle={isEn ? "Enter your account or recovery email to receive a verification code." : "যাচাই কোড পেতে আপনার অ্যাকাউন্ট বা রিকভারি ইমেইল দিন।"}
      footer={<Link href="/login" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Back to Sign in" : "লগইনে ফিরুন"}</Link>}
    >
      <form onSubmit={handleStartRecovery} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <input type="email" required spellCheck={false} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@shop.com" aria-label="Recovery email" className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)]" />
        <button type="submit" disabled={loading} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Sending code..." : "কোড পাঠানো হচ্ছে...") : isEn ? "Send recovery code" : "রিকভারি কোড পাঠান"}</span>
        </button>
      </form>
    </AuthShell>
  );
}

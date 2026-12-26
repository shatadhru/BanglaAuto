/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/account/recovery/verify/page.tsx):
 * ১. ৬-ডিজিট রিকভারি কোড Supabase verifyOtp() দিয়ে যাচাই করে।
 * ২. যাচাই সফল হলে /reset-password পেজে নিয়ে নিরাপদে পাসওয়ার্ড বদলাতে দেয়।
 * ============================================================
 */

"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { verifyEmailOtp } from "@/lib/auth/client-actions";

function RecoveryVerifyInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const { error } = await verifyEmailOtp(email, code);
    setLoading(false);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      return;
    }
    router.push("/reset-password");
  }

  return (
    <AuthShell
      title={isEn ? "Verify recovery request" : "রিকভারি কোড যাচাই করুন"}
      subtitle={isEn ? "Enter the 6-digit code sent to your recovery email." : "আপনার রিকভারি ইমেইলে পাঠানো ৬-ডিজিটের কোডটি বসান।"}
    >
      <form onSubmit={handleVerify} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@shop.com" aria-label="Email" className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)]" />
        <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="123456" aria-label="Recovery code" className="h-12 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-center text-[20px] font-semibold tracking-[0.35em] tabular-nums text-[var(--ink-solid)]" />
        <button type="submit" disabled={loading || code.length < 6} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Verifying..." : "যাচাই হচ্ছে...") : isEn ? "Continue to reset" : "পাসওয়ার্ড রিসেটে যান"}</span>
        </button>
      </form>
    </AuthShell>
  );
}

export default function RecoveryVerifyPage() {
  return <Suspense fallback={null}><RecoveryVerifyInner /></Suspense>;
}

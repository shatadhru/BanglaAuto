/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/verify-identity/page.tsx):
 * ১. Supabase Auth MFA (TOTP Authenticator) দিয়ে ২-ধাপ যাচাই করে
 *    এবং সেশনকে aal2 স্তরে উন্নীত করে।
 * ২. Passkey ও Backup Code যাচাইয়ের নিরাপদ পথ আলাদা রাখা হয়েছে।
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
import { createSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function VerifyIdentityPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [totpCode, setTotpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleVerifyTotp(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const supabase = createSupabaseBrowserClient();
    const { data: factors, error: listErr } = await supabase.auth.mfa.listFactors();
    const totpFactor = factors?.totp?.[0];
    if (listErr || !totpFactor) {
      setErrorMsg(isEn ? "No authenticator factor found on this account." : "এই অ্যাকাউন্টে কোনো ২-ধাপ Authenticator চালু নেই।");
      setLoading(false);
      return;
    }
    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId: totpFactor.id,
      code: totpCode.trim(),
    });
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      setLoading(false);
      return;
    }
    router.push("/settings/security");
  }

  return (
    <AuthShell
      title={isEn ? "Two-factor verification" : "২-ধাপ নিরাপত্তা যাচাই"}
      subtitle={isEn ? "Enter the 6-digit code from your authenticator app." : "আপনার Authenticator অ্যাপের ৬-ডিজিট কোডটি দিন।"}
      footer={
        <div className="flex items-center justify-center gap-4">
          <Link href="/passkey/login" className="font-medium text-[var(--heat-ink)] hover:underline">Passkey</Link>
          <Link href="/account/recovery" className="font-medium text-[var(--ink-72)] hover:text-[var(--ink-solid)]">{isEn ? "Use recovery" : "রিকভারি ব্যবহার করুন"}</Link>
        </div>
      }
    >
      <form onSubmit={handleVerifyTotp} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required value={totpCode} onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ""))} placeholder="000000" aria-label="Authenticator code" className="h-12 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-center text-[20px] font-semibold tracking-[0.35em] tabular-nums text-[var(--ink-solid)]" />
        <button type="submit" disabled={loading || totpCode.length < 6} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Verifying..." : "যাচাই হচ্ছে...") : isEn ? "Verify identity" : "পরিচয় যাচাই করুন"}</span>
        </button>
      </form>
    </AuthShell>
  );
}

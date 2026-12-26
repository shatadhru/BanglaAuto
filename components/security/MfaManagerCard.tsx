/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - MfaManagerCard.tsx):
 * ১. Supabase Auth-এর নিজস্ব TOTP 2FA (mfa.enroll, listFactors,
 *    challengeAndVerify, unenroll) ব্যবহার করে।
 * ২. QR কোড শুধু Supabase-এর ভেরিফায়েড ডাটা-ইউআরআই থেকে দেখানো হয়।
 * ============================================================
 */

"use client";

import { useEffect, useState } from "react";
import { Shield } from "lucide-react";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export function MfaManagerCard() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [factorId, setFactorId] = useState<string | null>(null);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [okMsg, setOkMsg] = useState("");

  useEffect(() => {
    createSupabaseBrowserClient().auth.mfa.listFactors().then(({ data }) => {
      const verified = data?.totp?.find((f) => f.status === "verified");
      if (verified) setFactorId(verified.id);
    });
  }, []);

  async function handleEnroll() {
    setBusy(true);
    setErrorMsg("");
    const { data, error } = await createSupabaseBrowserClient().auth.mfa.enroll({ factorType: "totp", friendlyName: "Scalvio Authenticator" });
    setBusy(false);
    if (error || !data) return setErrorMsg(mapAuthError(error?.message ?? "MFA enroll failed", isEn));
    setPendingId(data.id);
    setQrCode(data.totp.qr_code);
  }

  async function handleConfirm(event: React.FormEvent) {
    event.preventDefault();
    if (!pendingId) return;
    setBusy(true);
    const { error } = await createSupabaseBrowserClient().auth.mfa.challengeAndVerify({ factorId: pendingId, code: code.trim() });
    setBusy(false);
    if (error) return setErrorMsg(mapAuthError(error.message, isEn));
    setFactorId(pendingId);
    setPendingId(null);
    setQrCode(null);
    setCode("");
    setOkMsg(isEn ? "Two-factor authentication is now enabled." : "২-ধাপ নিরাপত্তা (2FA) সফলভাবে চালু হয়েছে।");
  }

  async function handleDisable() {
    if (!factorId) return;
    setBusy(true);
    const { error } = await createSupabaseBrowserClient().auth.mfa.unenroll({ factorId });
    setBusy(false);
    if (error) return setErrorMsg(mapAuthError(error.message, isEn));
    setFactorId(null);
    setOkMsg(isEn ? "Two-factor authentication disabled." : "২-ধাপ নিরাপত্তা বন্ধ করা হয়েছে।");
  }

  return (
    <div className="rounded-[14px] border border-[var(--border-faint)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5"><Shield className="h-5 w-5 text-[var(--forest-ink)]" aria-hidden="true" /><h2 className="text-[18px] font-semibold text-[var(--ink-solid)]">{isEn ? "Two-Factor Authentication (2FA)" : "২-ধাপ নিরাপত্তা (2FA)"}</h2></div>
        <StatusBadge tone={factorId ? "forest" : "neutral"}>{factorId ? (isEn ? "Enabled" : "চালু আছে") : isEn ? "Not enabled" : "বন্ধ আছে"}</StatusBadge>
      </div>
      <div className="mt-4 space-y-3"><AuthAlert tone="error" message={errorMsg} /><AuthAlert tone="success" message={okMsg} /></div>
      {!factorId && !qrCode && (
        <button type="button" disabled={busy} onClick={handleEnroll} className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-[14px] font-medium text-[var(--ink-solid)] hover:border-[var(--border-loud)] disabled:opacity-60 cursor-pointer">
          {busy && <ButtonLoader />}<span>{isEn ? "Set up Authenticator App" : "Authenticator অ্যাপ সেটআপ করুন"}</span>
        </button>
      )}
      {qrCode && (
        <form onSubmit={handleConfirm} className="mt-4 flex flex-col gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrCode} alt="2FA QR Code" className="h-40 w-40 rounded-[10px] border border-[var(--border-faint)] bg-white p-2" />
          <input type="text" inputMode="numeric" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} placeholder="123456" aria-label="6-digit code" className="h-11 max-w-[200px] rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[15px] font-semibold tabular-nums text-[var(--ink-solid)]" />
          <button type="submit" disabled={busy} className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white disabled:opacity-60 cursor-pointer">{busy && <ButtonLoader />}<span>{isEn ? "Verify & enable" : "যাচাই করে চালু করুন"}</span></button>
        </form>
      )}
      {factorId && (
        <button type="button" disabled={busy} onClick={handleDisable} className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[var(--border-faint)] px-4 text-[13px] font-medium text-[var(--crimson-ink)] hover:border-[var(--accent-crimson)] disabled:opacity-60 cursor-pointer">
          {busy && <ButtonLoader />}<span>{isEn ? "Disable 2FA" : "2FA বন্ধ করুন"}</span>
        </button>
      )}
    </div>
  );
}

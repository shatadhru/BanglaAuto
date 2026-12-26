/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/verify-email/page.tsx):
 * ১. ৬-ডিজিট OTP ইনপুটে inputMode="numeric" ও autocomplete="one-time-code"
 *    ব্যবহার করা হয়েছে; শুধু সংখ্যা গ্রহণ করে।
 * ২. Resend কোডে ৬০ সেকেন্ডের কুলডাউন রাখা হয়েছে (স্প্যাম প্রতিরোধে)।
 * ============================================================
 */

"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { sendMagicLink, verifyEmailOtp } from "@/lib/auth/client-actions";

function VerifyEmailContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [otpCode, setOtpCode] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [okMsg, setOkMsg] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [cooldown]);

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const { error } = await verifyEmailOtp(email, otpCode);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      setLoading(false);
      return;
    }
    setOkMsg(isEn ? "Email verified! Redirecting..." : "ইমেইল ভেরিফাই হয়েছে! ড্যাশবোর্ডে নেওয়া হচ্ছে...");
    router.push("/settings/security");
  }

  async function handleResend() {
    if (!email || cooldown > 0) return;
    setErrorMsg("");
    const { error } = await sendMagicLink(email);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
    } else {
      setCooldown(60);
      setOkMsg(isEn ? "New 6-digit code sent to your email." : "আপনার ইমেইলে নতুন ৬-ডিজিট কোড পাঠানো হয়েছে।");
    }
  }

  return (
    <AuthShell
      title={isEn ? "Verify your email" : "আপনার ইমেইল যাচাই করুন"}
      subtitle={isEn ? "Enter the 6-digit code sent to your inbox." : "আপনার ইমেইলে পাঠানো ৬-ডিজিটের কোডটি বসান।"}
      footer={<Link href="/register" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Change email" : "ইমেইল পরিবর্তন করুন"}</Link>}
    >
      <form onSubmit={handleVerify} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <AuthAlert tone="success" message={okMsg} />
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@shop.com" aria-label="Email" className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)]" />
        <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required value={otpCode} onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))} placeholder="123456" aria-label="6-digit code" className="h-12 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-center text-[20px] font-semibold tracking-[0.35em] tabular-nums text-[var(--ink-solid)]" />
        <button type="submit" disabled={loading || otpCode.length < 6} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Verifying..." : "যাচাই হচ্ছে...") : isEn ? "Verify email" : "যাচাই করুন"}</span>
        </button>
        <button type="button" disabled={cooldown > 0} onClick={handleResend} className="text-[13px] font-medium text-[var(--ink-72)] hover:text-[var(--ink-solid)] disabled:opacity-50 cursor-pointer">
          {cooldown > 0 ? `${isEn ? "Resend in" : "আবার পাঠান"} ${cooldown}s` : isEn ? "Resend code" : "নতুন কোড পাঠান"}
        </button>
      </form>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return <Suspense fallback={null}><VerifyEmailContent /></Suspense>;
}

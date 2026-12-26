/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/forgot-password/page.tsx):
 * ১. অ্যাকাউন্ট আছে কি না ফাঁস (User Enumeration) ঠেকাতে সবসময় একই
 *    সাধারণ কনফার্মেশন বার্তা দেখানো হয়।
 * ২. রিসেট লিংক শুধু এই সাইটের /auth/callback?next=/reset-password-এ যায়।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { requestPasswordReset } from "@/lib/auth/client-actions";

export default function ForgotPasswordPage() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const { error } = await requestPasswordReset(email);
    setLoading(false);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      return;
    }
    setSent(true);
  }

  return (
    <AuthShell
      title={isEn ? "Forgot password?" : "পাসওয়ার্ড ভুলে গেছেন?"}
      subtitle={isEn ? "Enter your email and we will send a secure reset link." : "আপনার ইমেইল দিন, আমরা নিরাপদ রিসেট লিংক পাঠিয়ে দেব।"}
      footer={<Link href="/login" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Back to Sign in" : "লগইনে ফিরে যান"}</Link>}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        {sent && (
          <AuthAlert
            tone="success"
            message={isEn ? "If an account matches this email, a reset link has been sent." : "এই ইমেইলে অ্যাকাউন্ট থাকলে ইনবক্সে রিসেট লিংক পাঠানো হয়েছে।"}
          />
        )}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="forgot-email" className="text-[13px] font-medium text-[var(--ink-88)]">
            {isEn ? "Email address" : "ইমেইল ঠিকানা"}
          </label>
          <input id="forgot-email" name="email" type="email" spellCheck={false} autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)]" />
        </div>
        <button type="submit" disabled={loading} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Sending..." : "পাঠানো হচ্ছে...") : isEn ? "Send reset link" : "রিসেট লিংক পাঠান"}</span>
        </button>
      </form>
    </AuthShell>
  );
}

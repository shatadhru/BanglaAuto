/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/magic-link/page.tsx):
 * ১. পাসওয়ার্ড ছাড়া লগইনের জন্য Supabase signInWithOtp() ব্যবহার করে।
 * ২. ম্যাজিক লিংক শুধু একবার ব্যবহারযোগ্য এবং /auth/callback-এ যাচাই হয়।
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
import { sendMagicLink } from "@/lib/auth/client-actions";

export default function MagicLinkPage() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSend(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const { error } = await sendMagicLink(email);
    setLoading(false);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      return;
    }
    setSent(true);
  }

  return (
    <AuthShell
      title={isEn ? "Sign in with Magic Link" : "ম্যাজিক লিংক দিয়ে লগইন"}
      subtitle={isEn ? "We will email you a one-click sign-in link — no password needed." : "পাসওয়ার্ড ছাড়াই লগইন করতে আপনার ইমেইলে ১-ক্লিক লিংক পাঠানো হবে।"}
      footer={<Link href="/login" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Use password instead" : "পাসওয়ার্ড দিয়ে লগইন করুন"}</Link>}
    >
      <form onSubmit={handleSend} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        {sent && <AuthAlert tone="success" message={isEn ? "Magic link sent! Check your email inbox." : "ম্যাজিক লিংক পাঠানো হয়েছে! আপনার ইমেইল চেক করুন।"} />}
        <input id="magic-email" name="email" type="email" spellCheck={false} autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@shop.com" aria-label="Email" className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)]" />
        <button type="submit" disabled={loading} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Sending link..." : "লিংক পাঠানো হচ্ছে...") : isEn ? "Email me a sign-in link" : "লগইন লিংক পাঠান"}</span>
        </button>
      </form>
    </AuthShell>
  );
}

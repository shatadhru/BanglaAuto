/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/invite/accept/page.tsx):
 * ১. ইনভাইট টোকেন URL প্যারাম থেকে পড়া হলেও আসল অনুমোদন Supabase
 *    সার্ভার/লগইন সেশনের মাধ্যমেই হবে (টোকেন বিশ্বাস করে ডেটা দেখায় না)।
 * ============================================================
 */

"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Users } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";

function InviteAcceptInner() {
  const params = useSearchParams();
  const { language } = useLanguage();
  const isEn = language === "en";
  const hasToken = Boolean(params.get("token"));

  return (
    <AuthShell
      title={isEn ? "Accept shop invitation" : "টিম ইনভাইট গ্রহণ করুন"}
      subtitle={
        hasToken
          ? isEn
            ? "Sign in or create an account to join this Scalvio AI shop workspace."
            : "এই Scalvio AI শপ টিমে যুক্ত হতে লগইন করুন অথবা নতুন অ্যাকাউন্ট খুলুন।"
          : isEn
            ? "This invitation link is missing a token or has expired."
            : "এই ইনভাইট লিংকটি অসম্পূর্ণ অথবা মেয়াদ শেষ হয়ে গেছে।"
      }
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--heat-12)] text-[var(--heat-ink)]">
          <Users className="h-5 w-5" aria-hidden="true" />
        </span>
        <Link href="/login" className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)]">
          {isEn ? "Sign in to accept" : "লগইন করে যুক্ত হোন"}
        </Link>
        <Link href="/register" className="text-[13px] font-medium text-[var(--ink-72)] hover:text-[var(--ink-solid)]">
          {isEn ? "Create a new account" : "নতুন অ্যাকাউন্ট খুলুন"}
        </Link>
      </div>
    </AuthShell>
  );
}

export default function InviteAcceptPage() {
  return <Suspense fallback={null}><InviteAcceptInner /></Suspense>;
}

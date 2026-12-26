/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/register/page.tsx):
 * ১. Modern Web Guidance মেনে autocomplete="name", "email" ও
 *    "new-password" এবং শক্তিশালী পাসওয়ার্ড ইনডিকেটর রাখা হয়েছে।
 * ২. শর্তাবলি (Terms) গ্রহণ বাধ্যতামূলক ও Supabase ইমেইল ভেরিফিকেশন
 *    চালু থাকলে /verify-email পেজে নিরাপদে পাঠিয়ে দেয়।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { registerWithEmail } from "@/lib/auth/client-actions";

export default function RegisterPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleRegister(event: React.FormEvent) {
    event.preventDefault();
    if (!accepted) {
      setErrorMsg(isEn ? "Please accept the Terms & Privacy Policy." : "অনুগ্রহ করে শর্তাবলি ও প্রাইভেসি পলিসি মেনে নিন।");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    const { error } = await registerWithEmail(fullName, email, password);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      setLoading(false);
      return;
    }
    router.push(`/verify-email?email=${encodeURIComponent(email.trim())}`);
  }

  return (
    <AuthShell
      title={isEn ? "Create your Scalvio AI account" : "নতুন Scalvio AI অ্যাকাউন্ট খুলুন"}
      subtitle={isEn ? "Set up your shop AI chatbot in 8 minutes." : "মাত্র ৮ মিনিটে আপনার শপের AI চ্যাটবট চালু করুন।"}
      footer={
        <span>
          {isEn ? "Already have an account? " : "আগে থেকেই অ্যাকাউন্ট আছে? "}
          <Link href="/login" className="font-semibold text-[var(--heat-ink)] hover:underline">
            {isEn ? "Sign in" : "লগইন করুন"}
          </Link>
        </span>
      }
    >
      <form onSubmit={handleRegister} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="reg-name" className="text-[13px] font-medium text-[var(--ink-88)]">
            {isEn ? "Full name" : "আপনার পুরো নাম"}
          </label>
          <input id="reg-name" name="fullname" type="text" autoComplete="name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)] focus-visible:border-[var(--heat-100)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-24)]" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="reg-email" className="text-[13px] font-medium text-[var(--ink-88)]">
            {isEn ? "Email address" : "ইমেইল ঠিকানা"}
          </label>
          <input id="reg-email" name="email" type="email" spellCheck={false} autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)] focus-visible:border-[var(--heat-100)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-24)]" />
        </div>
        <PasswordInput id="reg-password" name="password" label={isEn ? "Password" : "পাসওয়ার্ড"} value={password} onChange={setPassword} autoComplete="new-password" showStrength isEn={isEn} />
        <label className="flex items-start gap-2.5 text-[13px] text-[var(--ink-72)] cursor-pointer">
          <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--heat-100)]" />
          <span>{isEn ? "I accept the Terms of Service and Privacy Policy." : "আমি সার্ভিসের শর্তাবলি এবং প্রাইভেসি পলিসি মেনে নিচ্ছি।"}</span>
        </label>
        <button type="submit" disabled={loading} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Creating account..." : "অ্যাকাউন্ট তৈরি হচ্ছে...") : isEn ? "Create account" : "অ্যাকাউন্ট খুলুন"}</span>
        </button>
        <GoogleAuthButton label={isEn ? "Sign up with Google" : "Google দিয়ে রেজিস্টার"} onError={(m) => setErrorMsg(mapAuthError(m, isEn))} />
      </form>
    </AuthShell>
  );
}

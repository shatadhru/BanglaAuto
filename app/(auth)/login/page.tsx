/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/login/page.tsx):
 * ১. Modern Web Guidance মেনে autocomplete="username webauthn" এবং
 *    autocomplete="current-password" ব্যবহার করা হয়েছে।
 * ২. লগইন ব্যর্থ হলে mapAuthError() দিয়ে নিরাপদ বার্তা দেখানো হয়
 *    যাতে ইমেইল আছে কি না হ্যাকার বুঝতে না পারে।
 * ৩. Google OAuth, Passkey ও Magic Link-এর নিরাপদ অপশন যুক্ত আছে।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyRound, Mail } from "lucide-react";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { loginWithEmail } from "@/lib/auth/client-actions";

export default function LoginPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const { error } = await loginWithEmail(email, password);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      setLoading(false);
      return;
    }
    // সফল লগইন অডিট লগে সেভ করা হচ্ছে (ব্যর্থ হলেও লগইন আটকাবে না)
    fetch("/api/security/audit-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventType: "login_success" }),
    }).catch(() => {});
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthShell
      title={isEn ? "Sign in to Scalvio AI" : "Scalvio AI-তে লগইন করুন"}
      subtitle={isEn ? "Manage your shop AI, live chat, and orders." : "আপনার শপের AI, লাইভ চ্যাট ও অর্ডার ম্যানেজ করুন।"}
      footer={
        <span>
          {isEn ? "New to Scalvio AI? " : "নতুন অ্যাকাউন্ট খুলতে চান? "}
          <Link href="/register" className="font-semibold text-[var(--heat-ink)] hover:underline">
            {isEn ? "Create account" : "রেজিস্টার করুন"}
          </Link>
        </span>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-email" className="text-[13px] font-medium text-[var(--ink-88)]">{isEn ? "Email address" : "ইমেইল ঠিকানা"}</label>
          <input id="login-email" name="email" type="email" spellCheck={false} autoComplete="username webauthn" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3.5 text-[14px] text-[var(--ink-solid)] focus-visible:border-[var(--heat-100)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-24)]" />
        </div>
        <PasswordInput id="login-password" name="password" label={isEn ? "Password" : "পাসওয়ার্ড"} value={password} onChange={setPassword} autoComplete="current-password" />
        <div className="flex items-center justify-between text-[13px]">
          <label className="inline-flex items-center gap-2 text-[var(--ink-72)] cursor-pointer">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="h-4 w-4 accent-[var(--heat-100)]" />
            <span>{isEn ? "Remember me" : "মনে রাখুন"}</span>
          </label>
          <Link href="/forgot-password" className="font-medium text-[var(--heat-ink)] hover:underline">{isEn ? "Forgot password?" : "পাসওয়ার্ড ভুলে গেছেন?"}</Link>
        </div>
        <button type="submit" disabled={loading} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Signing in..." : "লগইন হচ্ছে...") : isEn ? "Sign in" : "লগইন করুন"}</span>
        </button>
        <GoogleAuthButton label={isEn ? "Continue with Google" : "Google দিয়ে লগইন"} onError={(m) => setErrorMsg(mapAuthError(m, isEn))} />
        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link href="/passkey/login" className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3 text-[13px] font-medium text-[var(--ink-solid)] hover:border-[var(--border-loud)]"><KeyRound className="h-3.5 w-3.5 text-[var(--heat-ink)]" aria-hidden="true" /><span>Passkey</span></Link>
          <Link href="/magic-link" className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3 text-[13px] font-medium text-[var(--ink-solid)] hover:border-[var(--border-loud)]"><Mail className="h-3.5 w-3.5 text-[var(--heat-ink)]" aria-hidden="true" /><span>Magic Link</span></Link>
        </div>
      </form>
    </AuthShell>
  );
}

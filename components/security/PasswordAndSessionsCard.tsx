/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - PasswordAndSessionsCard.tsx):
 * ১. নতুন পাসওয়ার্ড আপডেট শুধু ভেরিফায়েড Supabase সেশনেই চলে।
 * ২. "Sign out from all devices" বাটন Supabase signOut({ scope: "global" })
 *    কল করে সব ব্রাউজার ও ফোনের রিফ্রেশ টোকেন একসাথে বাতিল করে।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { signOutAllDevices, updateUserPassword } from "@/lib/auth/client-actions";

export function PasswordAndSessionsCard() {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [okMsg, setOkMsg] = useState("");

  async function handlePasswordSave(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setOkMsg("");
    const { error } = await updateUserPassword(newPassword);
    setLoading(false);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      return;
    }
    setNewPassword("");
    setOkMsg(isEn ? "Password updated successfully." : "পাসওয়ার্ড সফলভাবে আপডেট হয়েছে।");
  }

  async function handleGlobalSignOut() {
    setSigningOut(true);
    setErrorMsg("");
    const { error } = await signOutAllDevices();
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      setSigningOut(false);
      return;
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="rounded-[14px] border border-[var(--border-faint)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-5 w-5 text-[var(--heat-ink)]" aria-hidden="true" />
        <h2 className="text-[18px] font-semibold text-[var(--ink-solid)]">
          {isEn ? "Password & Active Sessions" : "পাসওয়ার্ড ও অ্যাকটিভ সেশন"}
        </h2>
      </div>
      <div className="mt-4 space-y-3">
        <AuthAlert tone="error" message={errorMsg} />
        <AuthAlert tone="success" message={okMsg} />
      </div>
      <form onSubmit={handlePasswordSave} className="mt-4 flex flex-col gap-3">
        <PasswordInput id="sec-new-pass" name="new-password" label={isEn ? "New password" : "নতুন পাসওয়ার্ড"} value={newPassword} onChange={setNewPassword} autoComplete="new-password" showStrength isEn={isEn} />
        <button type="submit" disabled={loading || newPassword.length < 8} className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Saving..." : "সেভ হচ্ছে...") : isEn ? "Update password" : "পাসওয়ার্ড আপডেট করুন"}</span>
        </button>
      </form>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-faint)] pt-5">
        <div>
          <p className="text-[14px] font-medium text-[var(--ink-solid)]">
            {isEn ? "Sign out from all devices" : "সব ডিভাইস থেকে লগআউট করুন"}
          </p>
          <p className="text-[13px] text-[var(--ink-64)]">
            {isEn ? "Revokes active sessions across every browser and phone." : "আপনার সব ব্রাউজার ও ফোনের লগইন সেশন সাথে সাথে বন্ধ করবে।"}
          </p>
        </div>
        <button type="button" disabled={signingOut} onClick={handleGlobalSignOut} className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-[13px] font-medium text-[var(--crimson-ink)] hover:border-[var(--accent-crimson)] disabled:opacity-60 cursor-pointer">
          {signingOut ? <ButtonLoader /> : <LogOut className="h-4 w-4" aria-hidden="true" />}
          <span>{isEn ? "Sign out all" : "সব লগআউট"}</span>
        </button>
      </div>
    </div>
  );
}

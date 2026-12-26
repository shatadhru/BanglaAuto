/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/reset-password/page.tsx):
 * ১. নতুন পাসওয়ার্ড ও কনফার্ম পাসওয়ার্ড ম্যাচ না করলে সাবমিট হয় না।
 * ২. Supabase updateUser({ password }) শুধু ভেরিফায়েড রিসেট সেশনেই
 *    কাজ করে; অন্য কেউ সরাসরি পাসওয়ার্ড বদলাতে পারবে না।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { mapAuthError } from "@/lib/auth/auth-helpers";
import { updateUserPassword } from "@/lib/auth/client-actions";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [okMsg, setOkMsg] = useState("");

  async function handleReset(event: React.FormEvent) {
    event.preventDefault();
    if (newPass !== confirmPass) {
      setErrorMsg(isEn ? "Passwords do not match." : "দুটি পাসওয়ার্ড এক নয়।");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    const { error } = await updateUserPassword(newPass);
    setLoading(false);
    if (error) {
      setErrorMsg(mapAuthError(error.message, isEn));
      return;
    }
    setOkMsg(isEn ? "Password updated! Redirecting..." : "পাসওয়ার্ড আপডেট হয়েছে! লগইনে নেওয়া হচ্ছে...");
    window.setTimeout(() => router.push("/login"), 1200);
  }

  return (
    <AuthShell
      title={isEn ? "Set a new password" : "নতুন পাসওয়ার্ড সেট করুন"}
      subtitle={isEn ? "Choose a strong password with at least 8 characters." : "কমপক্ষে ৮ অক্ষরের একটি শক্তিশালী পাসওয়ার্ড দিন।"}
    >
      <form onSubmit={handleReset} className="flex flex-col gap-4">
        <AuthAlert tone="error" message={errorMsg} />
        <AuthAlert tone="success" message={okMsg} />
        <PasswordInput id="new-pass" name="new-password" label={isEn ? "New password" : "নতুন পাসওয়ার্ড"} value={newPass} onChange={setNewPass} autoComplete="new-password" showStrength isEn={isEn} />
        <PasswordInput id="confirm-pass" name="confirm-password" label={isEn ? "Confirm password" : "পাসওয়ার্ড নিশ্চিত করুন"} value={confirmPass} onChange={setConfirmPass} autoComplete="new-password" />
        <button type="submit" disabled={loading} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{loading ? (isEn ? "Updating..." : "আপডেট হচ্ছে...") : isEn ? "Update password" : "পাসওয়ার্ড আপডেট করুন"}</span>
        </button>
      </form>
    </AuthShell>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - BackupCodesCard.tsx):
 * ১. /api/security/backup-codes থেকে নতুন ৮টি কোড আনে (সার্ভারে
 *    শুধু SHA-256 হ্যাশ সেভ হয়, প্লেইনটেক্সট নয়)।
 * ২. লোডিং অবস্থায় ButtonLoader দেখিয়ে ডাবল-ক্লিক আটকায়।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ButtonLoader } from "@/components/ui/ButtonLoader";

export function BackupCodesCard() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [codes, setCodes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/security/backup-codes", { method: "POST" });
      const data = (await res.json()) as { codes?: string[]; error?: string };
      if (!res.ok || !data.codes) {
        setErrorMsg(data.error || (isEn ? "Could not generate codes." : "ব্যাকআপ কোড তৈরি করা যায়নি।"));
      } else {
        setCodes(data.codes);
      }
    } catch {
      setErrorMsg(isEn ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[14px] border border-[var(--border-faint)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <KeyRound className="h-5 w-5 text-[var(--heat-ink)]" aria-hidden="true" />
          <h2 className="text-[18px] font-semibold text-[var(--ink-solid)]">
            {isEn ? "One-Time Backup Codes" : "একবার ব্যবহারযোগ্য ব্যাকআপ কোড"}
          </h2>
        </div>
        <button type="button" disabled={loading} onClick={handleGenerate} className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-[13px] font-medium text-[var(--ink-solid)] hover:border-[var(--border-loud)] disabled:opacity-60 cursor-pointer">
          {loading && <ButtonLoader />}
          <span>{isEn ? "Generate 8 codes" : "৮টি নতুন কোড বানান"}</span>
        </button>
      </div>
      <div className="mt-3"><AuthAlert tone="error" message={errorMsg} /></div>
      {codes.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {codes.map((code) => (
            <div key={code} className="rounded-[8px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3 py-2 text-center text-[13px] font-semibold tabular-nums text-[var(--ink-solid)]">
              {code}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

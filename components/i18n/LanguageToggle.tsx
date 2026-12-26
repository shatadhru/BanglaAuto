/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - LanguageToggle.tsx):
 * ১. শুধু "bn" অথবা "en" allow-list মান সেট করা হয়।
 * ২. এটি কোনো নেটওয়ার্ক কল বা সংবেদনশীল স্টেট পরিবর্তন করে না।
 * ============================================================
 */

"use client";

import { useLanguage } from "@/components/i18n/LanguageContext";

export function LanguageToggle() {
  const { language, text, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label={text.switchLangAria}
      className="inline-flex items-center rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-soft)] p-0.5 text-[12px] font-medium"
    >
      <button
        type="button"
        onClick={() => setLanguage("bn")}
        className={`rounded-[8px] px-2.5 py-1.5 transition cursor-pointer ${
          language === "bn"
            ? "bg-[var(--surface-card)] text-[var(--ink-solid)] shadow-[var(--shadow-card)]"
            : "text-[var(--ink-56)] hover:text-[var(--ink-solid)]"
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`rounded-[8px] px-2.5 py-1.5 transition cursor-pointer ${
          language === "en"
            ? "bg-[var(--surface-card)] text-[var(--ink-solid)] shadow-[var(--shadow-card)]"
            : "text-[var(--ink-56)] hover:text-[var(--ink-solid)]"
        }`}
      >
        EN
      </button>
    </div>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - DevicesAndRecoveryCard.tsx):
 * ১. Passkey, Recovery Email, Trusted Devices ও Login History-র
 *    নিরাপদ নেভিগেশন ও স্ট্যাটাস দেখায়।
 * ২. আসল ডিভাইস ও লগইন হিস্ট্রি ডেটাবেস টেবিল তৈরি হলে সেখান থেকে আসবে।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { Fingerprint, History, KeyRound, Laptop, MailCheck } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageContext";

export function DevicesAndRecoveryCard({ userEmail }: { userEmail: string }) {
  const { language } = useLanguage();
  const isEn = language === "en";

  const rows = [
    {
      Icon: Fingerprint,
      title: isEn ? "Passkeys (WebAuthn)" : "Passkey ম্যানেজমেন্ট",
      desc: isEn ? "Passwordless biometric sign-in on trusted devices." : "ফিঙ্গারপ্রিন্ট বা Face ID দিয়ে পাসওয়ার্ড ছাড়া লগইন।",
      href: "/passkey/setup",
      cta: isEn ? "Add Passkey" : "Passkey যোগ করুন",
    },
    {
      Icon: MailCheck,
      title: isEn ? "Recovery Email" : "রিকভারি ইমেইল",
      desc: userEmail || (isEn ? "Add a backup recovery email." : "অ্যাকাউন্ট ফেরত পেতে রিকভারি ইমেইল।"),
      href: "/account/recovery",
      cta: isEn ? "Manage" : "ম্যানেজ করুন",
    },
    {
      Icon: KeyRound,
      title: isEn ? "Backup Codes & Step-up Verification" : "ব্যাকআপ কোড ও বাড়তি যাচাই",
      desc: isEn ? "Verify identity before sensitive billing or security actions." : "গুরুত্বপূর্ণ পরিবর্তনের আগে অতিরিক্ত পরিচয় যাচাই।",
      href: "/verify-identity",
      cta: isEn ? "Verify" : "যাচাই করুন",
    },
    {
      Icon: Laptop,
      title: isEn ? "Logged-in & Trusted Devices" : "লগইন করা ও বিশ্বস্ত ডিভাইস",
      desc: isEn ? "Current browser session active · Audit log ready for DB table." : "বর্তমান ব্রাউজার সেশন চালু আছে।",
      href: "/session-expired",
      cta: isEn ? "Session status" : "সেশন স্ট্যাটাস",
    },
    {
      Icon: History,
      title: isEn ? "Login History & Risk Alerts" : "লগইন হিস্ট্রি ও ঝুঁকি সতর্কতা",
      desc: isEn ? "Unusual sign-in protection ready once login_audit table is active." : "অস্বাভাবিক লগইন সনাক্তকরণ সিস্টেম রেডি।",
      href: "/auth/rate-limited",
      cta: isEn ? "Rate limits" : "নিরাপত্তা নীতি",
    },
  ];

  return (
    <div className="rounded-[14px] border border-[var(--border-faint)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)]">
      <h2 className="text-[18px] font-semibold text-[var(--ink-solid)]">
        {isEn ? "Passkeys, Devices & Recovery" : "Passkey, ডিভাইস ও রিকভারি"}
      </h2>
      <div className="mt-4 divide-y divide-[var(--border-faint)]">
        {rows.map(({ Icon, title, desc, href, cta }) => (
          <div key={title} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--background-lighter)] text-[var(--heat-ink)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[14px] font-semibold text-[var(--ink-solid)]">{title}</p>
                <p className="text-[13px] text-[var(--ink-64)]">{desc}</p>
              </div>
            </div>
            <Link href={href} className="inline-flex min-h-[36px] items-center rounded-[8px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-3 text-[13px] font-medium text-[var(--ink-solid)] hover:border-[var(--border-loud)]">
              {cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

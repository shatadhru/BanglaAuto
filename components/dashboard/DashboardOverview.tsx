/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - DashboardOverview.tsx):
 * ১. শুধু সার্ভার থেকে আসা আসল ডেটা (প্ল্যান, ক্রেডিট, সিকিউরিটি স্ট্যাটাস,
 *    সাম্প্রতিক লগইন) দেখায়; কোনো নকল সংখ্যা নেই।
 * ২. সময় Asia/Dhaka টাইমজোনে ফিক্সড, তাই সার্ভার-ক্লায়েন্ট মিলে যায়।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { PageHeading } from "@/components/dashboard/PageHeading";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { CreditMeter } from "@/components/ui/CreditMeter";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import type { SecuritySnapshot } from "@/lib/auth/dashboard-data";
import type { AuthUserProfile } from "@/lib/auth/role-guard";

const planName: Record<string, string> = { fast: "Fast", smart: "Smart Bangla", pro: "Pro Sales", byok: "BYOK" };
const planCost: Record<string, number> = { fast: 1, smart: 2, pro: 5, byok: 0 };

export function DashboardOverview({ user, snapshot }: { user: AuthUserProfile; snapshot: SecuritySnapshot }) {
  const isEn = useLanguage().language === "en";
  const dateFormat = new Intl.DateTimeFormat(isEn ? "en-GB" : "bn-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" });
  const checklist = [
    { done: snapshot.hasMfa, en: "Turn on two-factor authentication", bn: "২-ধাপ নিরাপত্তা (2FA) চালু করুন", href: "/settings/security" },
    { done: snapshot.backupCodeCount > 0, en: "Save your backup codes", bn: "ব্যাকআপ কোড সংরক্ষণ করুন", href: "/settings/security" },
    { done: snapshot.passkeyCount > 0, en: "Add a passkey", bn: "একটি Passkey যোগ করুন", href: "/passkey/setup" },
  ];

  return (
    <>
      <PageHeading
        bn={`স্বাগতম, ${user.fullName}`}
        en={`Welcome, ${user.fullName}`}
        subBn={user.email}
        subEn={user.email}
        right={<StatusBadge tone={user.role === "admin" ? "heat" : "forest"}>{user.role === "admin" ? "Super Admin" : "Shop Owner"}</StatusBadge>}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <CreditMeter label={isEn ? "Reply credits left" : "বাকি রিপ্লাই ক্রেডিট"} usedCredits={Math.max(0, 1000 - user.creditBalance)} totalCredits={Math.max(1000, user.creditBalance)} />
        </div>
        <SurfaceCard>
          <p className="text-[13px] text-[var(--ink-64)]">{isEn ? "Current plan" : "বর্তমান প্ল্যান"}</p>
          <p className="mt-1 text-[22px] font-semibold text-[var(--ink-solid)]">{planName[user.planTier] ?? user.planTier}</p>
          <p className="mt-1 text-[13px] text-[var(--ink-72)]">{isEn ? `${planCost[user.planTier] ?? 1} credit per reply` : `প্রতি রিপ্লাইয়ে ${planCost[user.planTier] ?? 1} ক্রেডিট`}</p>
        </SurfaceCard>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SurfaceCard>
          <h2 className="text-[16px] font-semibold text-[var(--ink-solid)]">{isEn ? "Secure your account" : "অ্যাকাউন্ট সুরক্ষিত করুন"}</h2>
          <ul className="mt-3 divide-y divide-[var(--border-faint)]">
            {checklist.map((item) => (
              <li key={item.en}>
                <Link href={item.href} className="flex items-center gap-3 py-3 text-[14px] text-[var(--ink-solid)] hover:text-[var(--heat-ink)]">
                  {item.done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--forest-ink)]" aria-hidden="true" /> : <Circle className="h-5 w-5 shrink-0 text-[var(--ink-32)]" aria-hidden="true" />}
                  <span className={item.done ? "text-[var(--ink-64)] line-through" : ""}>{isEn ? item.en : item.bn}</span>
                </Link>
              </li>
            ))}
          </ul>
        </SurfaceCard>
        <SurfaceCard>
          <h2 className="text-[16px] font-semibold text-[var(--ink-solid)]">{isEn ? "Recent sign-ins" : "সাম্প্রতিক লগইন"}</h2>
          {snapshot.recentLogins.length === 0 ? (
            <p className="mt-3 text-[14px] text-[var(--ink-64)]">{isEn ? "No sign-ins recorded yet. The next time you log in it will appear here." : "এখনো কোনো লগইন রেকর্ড হয়নি। পরের লগইন থেকে এখানে দেখা যাবে।"}</p>
          ) : (
            <ul className="mt-3 divide-y divide-[var(--border-faint)]">
              {snapshot.recentLogins.map((login) => (
                <li key={login.created_at} className="flex items-center justify-between gap-3 py-3 text-[14px]">
                  <span className="text-[var(--ink-solid)]">{login.deviceLabel}</span>
                  <span className="text-[13px] tabular-nums text-[var(--ink-64)]">{dateFormat.format(new Date(login.created_at))}</span>
                </li>
              ))}
            </ul>
          )}
        </SurfaceCard>
      </div>
    </>
  );
}

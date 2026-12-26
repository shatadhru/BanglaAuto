/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AuthStatusPage.tsx):
 * ১. সব এরর ও স্ট্যাটাস পেজের (expired, locked, suspended,
 *    rate-limited, maintenance) জন্য নিরাপদ রিইউজেবল কার্ড।
 * ২. কোনো স্ট্যাক ট্রেস বা সিস্টেম গোপন তথ্য প্রদর্শন করে না।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { AlertTriangle, Clock, Lock, ShieldAlert, Wrench } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { useLanguage } from "@/components/i18n/LanguageContext";

type StatusKind = "expired" | "locked" | "denied" | "error" | "maintenance";

const iconMap = {
  expired: Clock,
  locked: Lock,
  denied: ShieldAlert,
  error: AlertTriangle,
  maintenance: Wrench,
};

export function AuthStatusPage({
  kind,
  titleBn,
  titleEn,
  descBn,
  descEn,
  actionHref = "/login",
  actionBn = "লগইন পেজে ফিরে যান",
  actionEn = "Back to Login",
}: {
  kind: StatusKind;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  actionHref?: string;
  actionBn?: string;
  actionEn?: string;
}) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const Icon = iconMap[kind];

  return (
    <AuthShell
      title={isEn ? titleEn : titleBn}
      subtitle={isEn ? descEn : descBn}
    >
      <div className="flex flex-col items-center gap-5 py-2 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--heat-12)] text-[var(--heat-ink)]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <Link
          href={actionHref}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)]"
        >
          {isEn ? actionEn : actionBn}
        </Link>
      </div>
    </AuthShell>
  );
}

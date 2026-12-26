/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AuthShell.tsx):
 * ১. সব অথেনটিকেশন পেজের জন্য অভিন্ন ও পরিষ্কার লেআউট।
 * ২. কোনো সিক্রেট বা অবিশ্বস্ত HTML এখানে রেন্ডার করা হয় না।
 * ============================================================
 */

"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Flame } from "lucide-react";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background-base)]">
      <header className="border-b border-[var(--border-faint)]">
        <div className="mx-auto flex h-16 w-full max-w-[1144px] items-center justify-between gap-2 border-x border-[var(--border-faint)] px-4 sm:px-6">
          <Link href="/" className="flex min-h-[44px] items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--heat-12)] text-[var(--heat-100)]">
              <Flame className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[var(--ink-solid)]">
              Scalvio AI
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1144px] flex-1 items-center justify-center border-x border-[var(--border-faint)] px-4 py-10 sm:px-8">
        <div className="w-full max-w-[440px] rounded-[14px] border border-[var(--border-faint)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)] sm:p-8">
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink-solid)]">
            {title}
          </h1>
          <p className="mt-1.5 text-[14px] leading-6 text-[var(--ink-72)]">
            {subtitle}
          </p>
          <div className="mt-6">{children}</div>
          {footer && (
            <div className="mt-6 border-t border-[var(--border-faint)] pt-4 text-center text-[13px] text-[var(--ink-72)]">
              {footer}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

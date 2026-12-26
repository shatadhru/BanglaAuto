/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - LandingFooter.tsx):
 * ১. ফাইনাল CTA ও আর্কিটেকচারাল ফুটার; শুধু যাচাইকৃত ইন্টারনাল রুট
 *    ব্যবহার করা হয়েছে, কোনো অকেজো বা বাহ্যিক লিংক নেই।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { GridCrosshair } from "@/components/hero/GridCrosshair";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { getLandingSectionsCopy } from "@/lib/i18n/landing-sections";

export function LandingFooter() {
  const { language } = useLanguage();
  const copy = getLandingSectionsCopy(language);

  return (
    <div className="below-fold-section w-full bg-[var(--background-base)]">
      {/* ফাইনাল কনভার্সন ব্যান্ড */}
      <section className="relative mx-auto w-full max-w-[1144px] border-x border-b border-[var(--border-faint)] px-5 py-16 text-center sm:px-10 sm:py-20">
        <GridCrosshair className="hidden -bottom-2 -left-2 xl:flex" />
        <GridCrosshair className="hidden -bottom-2 -right-2 xl:flex" />

        <h2
          className={`mx-auto max-w-[20ch] text-balance text-[28px] font-semibold leading-[1.16] text-[var(--ink-solid)] sm:text-[40px] ${
            language === "en" ? "tracking-[-0.03em]" : "tracking-normal"
          }`}
        >
          {copy.finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[50ch] text-balance text-[16px] leading-7 text-[var(--ink-72)]">
          {copy.finalCta.subtitle}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-6 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)] sm:w-auto"
          >
            <span>{copy.finalCta.primary}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/login"
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-card)] px-6 text-[14px] font-medium text-[var(--ink-solid)] transition hover:border-[var(--border-loud)] sm:w-auto"
          >
            {copy.finalCta.secondary}
          </Link>
        </div>
      </section>

      {/* ক্লিন আর্কিটেকচারাল ফুটার */}
      <footer className="mx-auto w-full max-w-[1144px] border-x border-[var(--border-faint)]">
        <div className="grid grid-cols-1 gap-10 px-5 py-12 sm:px-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--heat-12)] text-[var(--heat-100)]">
                <Flame className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-[var(--ink-solid)]">
                Scalvio AI
              </span>
            </Link>
            <p className="mt-3 max-w-[34ch] text-[14px] leading-6 text-[var(--ink-64)]">
              {copy.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-[13px] font-semibold text-[var(--ink-solid)]">{copy.footer.colProduct}</h3>
              <ul className="mt-3 space-y-2.5 text-[13px] text-[var(--ink-64)]">
                <li><a href="#workspace" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.demo}</a></li>
                <li><a href="#integrations" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.integrations}</a></li>
                <li><a href="#features" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.features}</a></li>
                <li><a href="#pricing" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.pricing}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[var(--ink-solid)]">{copy.footer.colAccount}</h3>
              <ul className="mt-3 space-y-2.5 text-[13px] text-[var(--ink-64)]">
                <li><Link href="/register" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.register}</Link></li>
                <li><Link href="/login" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.login}</Link></li>
                <li><Link href="/dashboard" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.dashboard}</Link></li>
                <li><Link href="/settings/security" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.security}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[var(--ink-solid)]">{copy.footer.colSystem}</h3>
              <ul className="mt-3 space-y-2.5 text-[13px] text-[var(--ink-64)]">
                <li><Link href="/design-system" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.designSystem}</Link></li>
                <li><Link href="/passkey/login" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.passkeyLogin}</Link></li>
                <li><Link href="/magic-link" className="transition hover:text-[var(--ink-solid)]">{copy.footer.links.magicLink}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-faint)] px-5 pt-5 pb-24 text-[12px] text-[var(--ink-56)] sm:px-10 sm:pb-6">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.location}</span>
        </div>
      </footer>
    </div>
  );
}

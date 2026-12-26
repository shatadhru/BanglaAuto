/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - IntegrationDetailPanel.tsx):
 * ১. নির্বাচিত প্ল্যাটফর্মের সৎ স্ট্যাটাস ("Available" বা "Connectable")
 *    এবং অনুমোদনের প্রয়োজনীয়তা স্পষ্টভাবে দেখায়।
 * ২. কখনোই ভুয়াভাবে "Connected" দেখানো হয় না।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeftRight, ArrowRight, KeyRound, ShieldCheck } from "lucide-react";
import { IntegrationLogo } from "@/components/omnichannel/IntegrationLogo";
import type { AppLanguage } from "@/lib/i18n/messages";
import { getOmnichannelCopy, type IntegrationNode } from "@/lib/i18n/omnichannel-data";

export function IntegrationDetailPanel({
  node,
  language,
}: {
  node: IntegrationNode;
  language: AppLanguage;
}) {
  const reduceMotion = useReducedMotion();
  const copy = getOmnichannelCopy(language);
  const isAvailable = node.status === "available";

  return (
    <div
      aria-live="polite"
      className="border-t border-[var(--border-faint)] bg-[var(--surface-card)] px-5 py-6 sm:px-10 sm:py-7"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={node.id}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
        >
          {/* বাম: লোগো, নাম, সৎ স্ট্যাটাস ও বিবরণ */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <IntegrationLogo node={node} size={24} />
              <h3 className="text-[18px] font-semibold text-[var(--ink-solid)]">
                {node.name}
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                  isAvailable
                    ? "bg-[color-mix(in_srgb,var(--accent-forest)_14%,transparent)] text-[var(--forest-ink)]"
                    : "bg-[var(--heat-12)] text-[var(--heat-ink)]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: isAvailable ? "var(--accent-forest)" : node.brandColor,
                  }}
                  aria-hidden="true"
                />
                {node.statusLabel[language]}
              </span>
              <span className="text-[12px] font-medium text-[var(--ink-56)]">
                {node.category[language]}
              </span>
            </div>

            <p className="mt-2.5 max-w-[66ch] text-[14px] leading-6 text-[var(--ink-72)]">
              {node.summary[language]}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-medium text-[var(--ink-64)]">
              <span className="inline-flex items-center gap-1.5">
                {isAvailable ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--forest-ink)]" aria-hidden="true" />
                ) : (
                  <KeyRound className="h-3.5 w-3.5 text-[var(--heat-ink)]" aria-hidden="true" />
                )}
                <span>{node.authNote[language]}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--ink-56)]" aria-hidden="true" />
                <span>{node.directionNote[language]}</span>
              </span>
            </div>
          </div>

          {/* ডান: পরিষ্কার CTA বাটন */}
          <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end">
            <Link
              href="/register"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[13px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)]"
            >
              <span>{copy.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#features"
              className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] px-4 text-[13px] font-medium text-[var(--ink-solid)] transition hover:border-[var(--border-loud)]"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

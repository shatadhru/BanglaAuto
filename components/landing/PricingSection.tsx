/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - PricingSection.tsx):
 * ১. সম্পূর্ণ ক্লায়েন্ট-সাইড ক্রেডিট হিসাব ও প্ল্যান তুলনা; কোনো পেমেন্ট
 *    বা সিক্রেট কী এখানে নেই।
 * ২. ডার্ক কনট্রাস্ট ব্যান্ডে WCAG AA/AAA (>= ৭:১) টেক্সট কনট্রাস্ট বজায়।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Wallet } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { getLandingSectionsCopy } from "@/lib/i18n/landing-sections";

const volumeOptions = [500, 1000, 3000, 5000] as const;

export function PricingSection() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const copy = getLandingSectionsCopy(language).pricing;
  const [billingMode, setBillingMode] = useState<"pack" | "byok">("pack");
  const [monthlyReplies, setMonthlyReplies] = useState<number>(1000);

  const numFmt = new Intl.NumberFormat(isEn ? "en-US" : "bn-BD");

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="below-fold-section relative w-full border-y border-white/10 bg-[#121212] text-[#f5f5f5]"
    >
      <div className="mx-auto w-full max-w-[1144px] border-x border-white/10">
        {/* হেডার ও ক্রেডিট প্যাক / BYOK টগল */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 px-5 py-12 sm:px-10 sm:py-16 lg:flex-row lg:items-end">
          <div>
            <h2
              id="pricing-heading"
              className={`max-w-[22ch] text-balance text-[28px] font-semibold leading-[1.16] text-white sm:text-[42px] ${
                isEn ? "tracking-[-0.03em]" : "tracking-normal"
              }`}
            >
              {copy.titleStart}{" "}
              <span className="text-[#ff7a42]">{copy.titleHighlight}</span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-7 text-neutral-300 sm:text-[16px]">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={copy.modePack}
            className="inline-flex self-start rounded-[10px] border border-white/15 bg-white/5 p-1"
          >
            <button
              type="button"
              onClick={() => setBillingMode("pack")}
              className={`min-h-[38px] rounded-[8px] px-4 text-[13px] font-semibold transition cursor-pointer ${
                billingMode === "pack"
                  ? "bg-[var(--heat-100)] text-white"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              {copy.modePack}
            </button>
            <button
              type="button"
              onClick={() => setBillingMode("byok")}
              className={`min-h-[38px] rounded-[8px] px-4 text-[13px] font-semibold transition cursor-pointer ${
                billingMode === "byok"
                  ? "bg-[var(--heat-100)] text-white"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              {copy.modeByok}
            </button>
          </div>
        </div>

        {billingMode === "pack" ? (
          <>
            {/* ইন্টারেক্টিভ মাসিক রিপ্লাই ক্যালকুলেটর স্ট্রিপ */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-4 sm:px-10">
              <span className="text-[13px] font-medium text-neutral-300">{copy.volumeLabel}</span>
              <div className="flex flex-wrap items-center gap-2">
                {volumeOptions.map((vol) => {
                  const active = monthlyReplies === vol;
                  return (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setMonthlyReplies(vol)}
                      className={`min-h-[34px] rounded-[8px] border px-3.5 text-[13px] font-semibold tabular-nums transition cursor-pointer ${
                        active
                          ? "border-[#ff7a42] bg-[#ff7a42]/15 text-[#ff9366]"
                          : "border-white/15 bg-transparent text-neutral-300 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {numFmt.format(vol)} {copy.repliesUnit}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ৩-কলাম ফ্লাশ টিয়ার তুলনা */}
            <div className="grid grid-cols-1 divide-y divide-white/10 border-b border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {copy.tiers.map((tier) => {
                const monthlyCostBdt = monthlyReplies * tier.cost;
                const repliesPerPack = Math.floor(1000 / tier.cost);
                return (
                  <div
                    key={tier.id}
                    className={`flex flex-col justify-between p-6 sm:p-9 ${
                      tier.highlight ? "bg-white/[0.04]" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[20px] font-semibold text-white">{tier.name}</h3>
                        {tier.highlight ? (
                          <span className="rounded-full bg-[#ff7a42]/20 px-2.5 py-0.5 text-[12px] font-semibold text-[#ff9366]">
                            {copy.recommended}
                          </span>
                        ) : (
                          <span className="text-[12px] font-medium text-neutral-400">{tier.tag}</span>
                        )}
                      </div>

                      <div className="mt-5 flex items-baseline gap-2 tabular-nums">
                        <span className="text-[36px] font-semibold tracking-tight text-white">
                          ৳{numFmt.format(monthlyCostBdt)}
                        </span>
                        <span className="text-[13px] text-neutral-400">
                          / {numFmt.format(monthlyReplies)} {copy.repliesUnit}
                        </span>
                      </div>

                      <p className="mt-3 text-[14px] leading-6 text-neutral-300 md:min-h-[48px]">{tier.desc}</p>

                      <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[13px]">
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-neutral-400">{copy.perReply}</dt>
                          <dd className="font-semibold tabular-nums text-white">
                            {numFmt.format(tier.cost)} {copy.creditsUnit}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-neutral-400">{copy.repliesPerThousand}</dt>
                          <dd className="font-semibold tabular-nums text-[#6ce38f]">
                            {numFmt.format(repliesPerPack)} {copy.repliesUnit}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <Link
                      href="/register"
                      className={`mt-7 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] px-4 text-[14px] font-semibold transition ${
                        tier.highlight
                          ? "bg-[var(--heat-100)] text-white shadow-[var(--shadow-heat)] hover:bg-[var(--heat-90)]"
                          : "border border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                      }`}
                    >
                      <span>{copy.startCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* BYOK প্যানেল */
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3 className="text-[24px] font-semibold text-white">{copy.byok.headline}</h3>
              <p className="mt-2 max-w-[52ch] text-[15px] leading-6 text-neutral-300">
                {copy.byok.desc}
              </p>
              <ul className="mt-6 space-y-2.5">
                {copy.byok.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-[14px] text-neutral-200">
                    <Check className="h-4 w-4 shrink-0 text-[#6ce38f]" aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-5 rounded-[12px] border border-white/15 bg-white/[0.04] p-6 lg:col-span-5">
              <div>
                <span className="text-[40px] font-semibold tabular-nums text-white">{copy.byok.price}</span>
                <span className="ml-2 text-[14px] text-neutral-300">{copy.byok.period}</span>
              </div>
              <Link
                href="/register"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--heat-100)] px-5 text-[14px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)]"
              >
                <span>{copy.byok.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* নিচের ২-কলাম সুবিধা স্ট্রিপ: ৳০ FAQ ক্যাশ + বিকাশ রিনিউয়াল */}
        <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="flex items-start gap-4 px-6 py-6 sm:px-10">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#6ce38f]" aria-hidden="true" />
            <div>
              <h3 className="text-[15px] font-semibold text-white">{copy.faqPerkTitle}</h3>
              <p className="mt-1 text-[14px] leading-6 text-neutral-300">{copy.faqPerkDesc}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 px-6 py-6 sm:px-10">
            <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#ff7a42]" aria-hidden="true" />
            <div>
              <h3 className="text-[15px] font-semibold text-white">{copy.bkashPerkTitle}</h3>
              <p className="mt-1 text-[14px] leading-6 text-neutral-300">{copy.bkashPerkDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

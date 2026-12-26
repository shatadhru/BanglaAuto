/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - DesktopConstellation.tsx):
 * ১. সম্পূর্ণ ডিক্লারেটিভ SVG ও CSS অ্যানিমেশন — কোনো অসীম JS
 *    requestAnimationFrame লুপ বা বাহ্যিক নেটওয়ার্ক কল নেই।
 * ২. useReducedMotion() চালু থাকলে চলমান পার্টিকেল শান্ত থাকে।
 * ============================================================
 */

"use client";

import { useReducedMotion } from "motion/react";
import { ArrowLeftRight } from "lucide-react";
import { IntegrationLogo } from "@/components/omnichannel/IntegrationLogo";
import type { AppLanguage } from "@/lib/i18n/messages";
import {
  getOmnichannelCopy,
  OMNICHANNEL_NODES,
  type IntegrationId,
  type IntegrationNode,
} from "@/lib/i18n/omnichannel-data";

const HUB_X = 500;
const HUB_Y = 260;

// প্রতিটি প্ল্যাটফর্ম থেকে সেন্ট্রাল হাব পর্যন্ত মসৃণ কিউবিক বেজিয়ার পথ
function buildCurve(node: IntegrationNode) {
  const offset = node.side === "left" ? 155 : -155;
  const inbound = `M ${node.x} ${node.y} C ${node.x + offset} ${node.y}, ${HUB_X - offset} ${HUB_Y}, ${HUB_X} ${HUB_Y}`;
  const outbound = `M ${HUB_X} ${HUB_Y} C ${HUB_X - offset} ${HUB_Y}, ${node.x + offset} ${node.y}, ${node.x} ${node.y}`;
  return { inbound, outbound };
}

export function DesktopConstellation({
  language,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  language: AppLanguage;
  selectedId: IntegrationId;
  hoveredId: IntegrationId | null;
  onSelect: (id: IntegrationId) => void;
  onHover: (id: IntegrationId | null) => void;
}) {
  const reduceMotion = useReducedMotion();
  const copy = getOmnichannelCopy(language);
  const outerNodes = OMNICHANNEL_NODES.filter((n) => n.side !== "center");
  const hubNode = OMNICHANNEL_NODES.find((n) => n.id === "ai-assistant")!;
  const isHubActive = selectedId === "ai-assistant" || hoveredId === "ai-assistant";

  return (
    <div className="relative hidden w-full overflow-hidden bg-[var(--background-lighter)] lg:block">
      {/* সূক্ষ্ম আর্কিটেকচারাল ডট গ্রিড ও সেন্ট্রাল হিট আভা */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(var(--border-loud) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, var(--heat-12) 0%, transparent 46%)",
        }}
      />

      {/* গ্রুপ লেবেল (বাম: চ্যানেল, ডান: ওয়েব ও AI ইঞ্জিন) */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between px-8 pt-5 text-[12px] font-semibold text-[var(--ink-56)]">
        <span>{copy.leftGroupLabel}</span>
        <span>{copy.rightGroupLabel}</span>
      </div>

      {/* ১০০০×৫২০ রেসপন্সিভ কনস্টেলেশন স্টেজ */}
      <div className="relative mx-auto aspect-[1000/520] max-h-[540px] w-full max-w-[1080px]">
        {/* অ্যানিমেটেড SVG সংযোগ বিম ও চলমান দুই-মুখী পার্টিকেল */}
        <svg
          viewBox="0 0 1000 520"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* সেন্ট্রাল অরবিটাল ট্র্যাক */}
          <circle
            cx={HUB_X}
            cy={HUB_Y}
            r="102"
            stroke="var(--border-muted)"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="omni-orbit origin-center"
            style={{ transformOrigin: `${HUB_X}px ${HUB_Y}px` }}
          />
          <circle
            cx={HUB_X}
            cy={HUB_Y}
            r="140"
            stroke="var(--border-faint)"
            strokeWidth="1"
          />

          {outerNodes.map((node) => {
            const { inbound, outbound } = buildCurve(node);
            const active = selectedId === node.id || hoveredId === node.id;

            return (
              <g key={node.id}>
                {/* বেস হেয়ারলাইন কানেকশন */}
                <path
                  d={inbound}
                  stroke="var(--border-muted)"
                  strokeWidth={active ? 1.8 : 1.25}
                  strokeLinecap="round"
                  className="transition-all duration-200"
                />

                {/* চলমান এনার্জি ড্যাশ বিম */}
                <path
                  d={inbound}
                  stroke={active ? node.brandColor : "var(--heat-48)"}
                  strokeWidth={active ? 2 : 1.35}
                  strokeOpacity={active ? 0.85 : 0.4}
                  strokeDasharray="6 26"
                  strokeLinecap="round"
                  className="omni-beam-inbound transition-colors duration-200"
                />

                {/* দুই-মুখী চলমান লাইট পার্টিকেল (reduced-motion বন্ধ থাকলেই চলে) */}
                {!reduceMotion && (
                  <>
                    {/* ইনবাউন্ড: প্ল্যাটফর্ম → সেন্ট্রাল হাব */}
                    <circle
                      r={active ? 6.5 : 5}
                      fill={node.brandColor}
                      opacity={active ? 0.28 : 0.16}
                    >
                      <animateMotion
                        path={inbound}
                        dur={node.inboundDur}
                        begin={node.delay}
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle r={active ? 3.5 : 2.8} fill={node.brandColor}>
                      <animateMotion
                        path={inbound}
                        dur={node.inboundDur}
                        begin={node.delay}
                        repeatCount="indefinite"
                      />
                    </circle>

                    {/* আউটবাউন্ড: সেন্ট্রাল হাব → প্ল্যাটফর্ম (হিট অরেঞ্জ রিপ্লাই সিগন্যাল) */}
                    <circle
                      r={active ? 5.5 : 4.2}
                      fill="#FA5D19"
                      opacity={active ? 0.28 : 0.16}
                    >
                      <animateMotion
                        path={outbound}
                        dur={node.outboundDur}
                        begin={node.delay}
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle r={active ? 3 : 2.4} fill="#FA5D19">
                      <animateMotion
                        path={outbound}
                        dur={node.outboundDur}
                        begin={node.delay}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* সেন্ট্রাল Scalvio AI Hub · AI Assistant */}
        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: "50%", top: "50%" }}
        >
          <div className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="omni-hub-ring pointer-events-none absolute h-[164px] w-[164px] rounded-full border border-[var(--heat-48)]"
            />
            <span
              aria-hidden="true"
              className="omni-hub-ring-delayed pointer-events-none absolute h-[164px] w-[164px] rounded-full border border-[var(--heat-24)]"
            />

            <button
              type="button"
              onClick={() => onSelect("ai-assistant")}
              onMouseEnter={() => onHover("ai-assistant")}
              onMouseLeave={() => onHover(null)}
              aria-pressed={selectedId === "ai-assistant"}
              className={`relative flex h-[156px] w-[156px] flex-col items-center justify-center rounded-full border bg-[var(--surface-card)] p-4 text-center shadow-[var(--shadow-card)] transition duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-100)] ${
                isHubActive
                  ? "scale-[1.03] border-[var(--heat-100)]"
                  : "border-[var(--heat-48)] hover:border-[var(--heat-100)]"
              }`}
            >
              <IntegrationLogo node={hubNode} size={22} />
              <span className="mt-2.5 text-[15px] font-semibold leading-tight text-[var(--ink-solid)]">
                {copy.hubTitle}
              </span>
              <span className="mt-0.5 text-[12px] font-medium text-[var(--heat-ink)]">
                {copy.hubSubtitle}
              </span>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--heat-8)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-72)]">
                <ArrowLeftRight className="h-3 w-3 text-[var(--heat-100)]" aria-hidden="true" />
                <span>{copy.hubLiveLabel}</span>
              </span>
            </button>
          </div>
        </div>

        {/* চারপাশের ৮টি ইন্টারেক্টিভ প্ল্যাটফর্ম নোড */}
        {outerNodes.map((node) => {
          const isSelected = selectedId === node.id;
          const isHovered = hoveredId === node.id;
          const active = isSelected || isHovered;

          return (
            <div
              key={node.id}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(node.x / 1000) * 100}%`,
                top: `${(node.y / 520) * 100}%`,
              }}
            >
              <button
                type="button"
                onClick={() => onSelect(node.id)}
                onMouseEnter={() => onHover(node.id)}
                onMouseLeave={() => onHover(null)}
                aria-pressed={isSelected}
                style={{
                  animationDelay: node.floatDelay,
                  borderColor: active ? node.brandColor : undefined,
                }}
                className={`omni-node-float group flex min-w-[168px] items-center gap-3 rounded-[14px] border bg-[var(--surface-card)] px-3.5 py-2.5 text-left shadow-[var(--shadow-card)] transition duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-100)] ${
                  isSelected
                    ? "ring-2 ring-[var(--heat-24)]"
                    : "border-[var(--border-faint)] hover:border-[var(--border-loud)]"
                }`}
              >
                <IntegrationLogo node={node} size={22} />

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-[var(--ink-solid)]">
                    {node.shortName}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-64)]">
                    <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                      <span
                        className="omni-signal-ring absolute inline-flex h-full w-full rounded-full"
                        style={{ backgroundColor: node.brandColor }}
                      />
                      <span
                        className="relative inline-flex h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: node.brandColor }}
                      />
                    </span>
                    <span className="truncate">{node.statusLabel[language]}</span>
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

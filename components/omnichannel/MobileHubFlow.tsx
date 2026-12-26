/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - MobileHubFlow.tsx):
 * ১. মোবাইল ও ট্যাবলেটের জন্য আলাদা ভার্টিক্যাল হাব-অ্যান্ড-স্পোক লেআউট;
 *    কোনো ডেস্কটপ ডায়াগ্রাম চাপাচাপি করে ছোট করা হয়নি।
 * ২. কম-পাওয়ার অ্যান্ড্রয়েড ডিভাইসে ফাস্ট চলার জন্য শুধু হালকা SVG ও
 *    CSS অ্যানিমেশন ব্যবহার করা হয়েছে; reduced-motion সমর্থিত।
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

const TOP_ANCHORS = [58, 132, 228, 302];

function MobileNodeTile({
  node,
  language,
  selected,
  onSelect,
}: {
  node: IntegrationNode;
  language: AppLanguage;
  selected: boolean;
  onSelect: (id: IntegrationId) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      style={{ borderColor: selected ? node.brandColor : undefined }}
      className={`flex min-h-[68px] w-full items-center gap-2.5 rounded-[12px] border bg-[var(--surface-card)] px-3 py-2.5 text-left shadow-[var(--shadow-card)] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-100)] ${
        selected
          ? "ring-2 ring-[var(--heat-24)]"
          : "border-[var(--border-faint)] active:scale-[0.99]"
      }`}
    >
      <IntegrationLogo node={node} size={22} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold text-[var(--ink-solid)]">
          {node.shortName}
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--ink-64)]">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: node.brandColor }}
            aria-hidden="true"
          />
          <span className="truncate">{node.statusLabel[language]}</span>
        </span>
      </span>
    </button>
  );
}

function MobileManifold({
  nodes,
  direction,
  selectedId,
  reduceMotion,
}: {
  nodes: IntegrationNode[];
  direction: "top-to-hub" | "hub-to-bottom";
  selectedId: IntegrationId;
  reduceMotion: boolean | null;
}) {
  return (
    <svg
      viewBox="0 0 360 68"
      fill="none"
      className="mx-auto block h-[68px] w-full max-w-[460px]"
      aria-hidden="true"
    >
      {nodes.map((node, index) => {
        const x = TOP_ANCHORS[index] ?? 180;
        const inbound =
          direction === "top-to-hub"
            ? `M ${x} 0 C ${x} 36, 180 32, 180 68`
            : `M ${x} 68 C ${x} 32, 180 36, 180 0`;
        const outbound =
          direction === "top-to-hub"
            ? `M 180 68 C 180 32, ${x} 36, ${x} 0`
            : `M 180 0 C 180 36, ${x} 32, ${x} 68`;
        const active = selectedId === node.id;

        return (
          <g key={node.id}>
            <path
              d={inbound}
              stroke="var(--border-muted)"
              strokeWidth={active ? 1.8 : 1.2}
            />
            <path
              d={inbound}
              stroke={active ? node.brandColor : "var(--heat-48)"}
              strokeWidth={active ? 1.8 : 1.2}
              strokeOpacity={active ? 0.85 : 0.45}
              strokeDasharray="5 20"
              className="omni-beam-inbound"
            />
            {!reduceMotion && (
              <>
                <circle r={active ? 3.2 : 2.5} fill={node.brandColor}>
                  <animateMotion
                    path={inbound}
                    dur={node.inboundDur}
                    begin={node.delay}
                    repeatCount="indefinite"
                  />
                </circle>
                <circle r={active ? 2.6 : 2.1} fill="#FA5D19">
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
  );
}

export function MobileHubFlow({
  language,
  selectedId,
  onSelect,
}: {
  language: AppLanguage;
  selectedId: IntegrationId;
  onSelect: (id: IntegrationId) => void;
}) {
  const reduceMotion = useReducedMotion();
  const copy = getOmnichannelCopy(language);
  const topNodes = OMNICHANNEL_NODES.filter((n) => n.side === "left");
  const bottomNodes = OMNICHANNEL_NODES.filter((n) => n.side === "right");
  const hubNode = OMNICHANNEL_NODES.find((n) => n.id === "ai-assistant")!;
  const hubSelected = selectedId === "ai-assistant";

  return (
    <div className="relative bg-[var(--background-lighter)] px-4 py-6 sm:px-6 lg:hidden">
      {/* উপরের ৪টি মেসেজিং চ্যানেল */}
      <p className="mb-2.5 text-[12px] font-semibold text-[var(--ink-56)]">
        {copy.leftGroupLabel}
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {topNodes.map((node) => (
          <MobileNodeTile
            key={node.id}
            node={node}
            language={language}
            selected={selectedId === node.id}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* উপরের অ্যানিমেটেড সংযোগ ম্যানিফোল্ড */}
      <MobileManifold
        nodes={topNodes}
        direction="top-to-hub"
        selectedId={selectedId}
        reduceMotion={reduceMotion}
      />

      {/* সেন্ট্রাল Scalvio AI Hub · AI Assistant */}
      <div className="relative mx-auto flex max-w-[300px] items-center justify-center">
        <span
          aria-hidden="true"
          className="omni-hub-ring pointer-events-none absolute inset-0 rounded-[18px] border border-[var(--heat-48)]"
        />
        <button
          type="button"
          onClick={() => onSelect("ai-assistant")}
          aria-pressed={hubSelected}
          className={`relative flex w-full items-center gap-3 rounded-[18px] border bg-[var(--surface-card)] px-4 py-3.5 text-left shadow-[var(--shadow-card)] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-100)] ${
            hubSelected
              ? "border-[var(--heat-100)] ring-2 ring-[var(--heat-24)]"
              : "border-[var(--heat-48)]"
          }`}
        >
          <IntegrationLogo node={hubNode} size={20} />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold text-[var(--ink-solid)]">
              {copy.hubTitle}
            </span>
            <span className="block text-[12px] font-medium text-[var(--heat-ink)]">
              {copy.hubSubtitle}
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--heat-8)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-72)]">
            <ArrowLeftRight className="h-3 w-3 text-[var(--heat-100)]" aria-hidden="true" />
            <span>{copy.hubLiveLabel}</span>
          </span>
        </button>
      </div>

      {/* নিচের অ্যানিমেটেড সংযোগ ম্যানিফোল্ড */}
      <MobileManifold
        nodes={bottomNodes}
        direction="hub-to-bottom"
        selectedId={selectedId}
        reduceMotion={reduceMotion}
      />

      {/* নিচের ৪টি ওয়েব ও AI ইঞ্জিন */}
      <div className="grid grid-cols-2 gap-2.5">
        {bottomNodes.map((node) => (
          <MobileNodeTile
            key={node.id}
            node={node}
            language={language}
            selected={selectedId === node.id}
            onSelect={onSelect}
          />
        ))}
      </div>
      <p className="mt-2.5 text-right text-[12px] font-semibold text-[var(--ink-56)]">
        {copy.rightGroupLabel}
      </p>
    </div>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - CapabilityPanels.tsx):
 * ১. শুধু স্ট্যাটিক ডেমো ইন্টারঅ্যাকশন; কোনো আসল API বা ডেটাবেস কল নেই।
 * ২. ক্লিপবোর্ড কপি try/catch-এ সুরক্ষিত এবং কপি করার সময় ButtonLoader দেখায়।
 * ============================================================
 */

"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CheckCircle2, Copy, MapPin, Phone, Send, UserCheck } from "lucide-react";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import type { LandingSectionsCopy } from "@/lib/i18n/landing-sections";

export function ShopDataPanel({ copy }: { copy: LandingSectionsCopy["catalog"] }) {
  const [selectedId, setSelectedId] = useState(copy.queries[0].id);
  const active = copy.queries.find((q) => q.id === selectedId) ?? copy.queries[0];

  return (
    <div className="flex flex-col divide-y divide-[var(--border-faint)]">
      {/* প্রশ্ন বাছাই স্ট্রিপ */}
      <div className="bg-[var(--background-lighter)] px-5 py-4 sm:px-7">
        <p className="text-[12px] font-medium text-[var(--ink-64)]">{copy.promptLabel}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {copy.queries.map((q) => {
            const isSelected = q.id === active.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedId(q.id)}
                className={`min-h-[36px] rounded-[8px] border px-3 text-[13px] font-medium transition cursor-pointer ${
                  isSelected
                    ? "border-[var(--heat-100)] bg-[var(--heat-12)] text-[var(--heat-ink)]"
                    : "border-[var(--border-faint)] bg-[var(--surface-card)] text-[var(--ink-72)] hover:border-[var(--border-loud)] hover:text-[var(--ink-solid)]"
                }`}
              >
                {q.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* লাইভ ক্যাটালগ ম্যাচ টেবিল */}
      <div className="divide-y divide-[var(--border-faint)] bg-[var(--surface-card)]">
        <div className="flex items-center justify-between px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-56)] sm:px-7">
          <span>{copy.tableTitle}</span>
          <span className="text-[var(--forest-ink)]">{active.badge}</span>
        </div>
        {copy.rows.map((row, idx) => {
          const matched = idx === active.matchedIndex;
          return (
            <div
              key={row.name}
              className={`flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[13px] transition-colors sm:px-7 ${
                matched ? "bg-[var(--heat-4)]" : ""
              }`}
            >
              <span className="flex items-center gap-2 font-medium text-[var(--ink-solid)]">
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${matched ? "text-[var(--heat-100)]" : "text-[var(--ink-32)]"}`}
                  aria-hidden="true"
                />
                {row.name}
              </span>
              <span className="flex items-center gap-4 tabular-nums">
                <span className="font-semibold text-[var(--ink-solid)]">{row.price}</span>
                <span className={matched ? "font-medium text-[var(--forest-ink)]" : "text-[var(--ink-64)]"}>
                  {row.stock}
                </span>
              </span>
            </div>
          );
        })}
      </div>

      {/* যাচাইকৃত রিপ্লাই */}
      <div className="flex flex-col gap-3 bg-[var(--background-base)] px-5 py-5 sm:px-7">
        <p className="max-w-[85%] self-start rounded-[12px] border border-[var(--border-faint)] bg-[var(--surface-card)] px-4 py-2.5 text-[13px] leading-5 text-[var(--ink-solid)]">
          {active.question}
        </p>
        <p className="max-w-[92%] self-end rounded-[12px] border border-[var(--heat-24)] bg-[var(--heat-4)] px-4 py-3 text-[13px] leading-5 text-[var(--ink-solid)]">
          {active.reply}
        </p>
      </div>
    </div>
  );
}

export function LiveChatPanel({ copy }: { copy: LandingSectionsCopy["livechat"] }) {
  const [ownerLive, setOwnerLive] = useState(false);

  return (
    <div className="flex h-full flex-col divide-y divide-[var(--border-faint)] bg-[var(--surface-card)]">
      {/* কনভারসেশন টপ বার */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--background-lighter)] px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 rounded-full ${ownerLive ? "bg-[var(--accent-forest)]" : "bg-[var(--heat-100)]"}`}
            aria-hidden="true"
          />
          <div>
            <p className="text-[13px] font-semibold text-[var(--ink-solid)]">{copy.buyerName}</p>
            <p className="text-[12px] text-[var(--ink-64)]">
              {ownerLive ? copy.humanModeLabel : copy.aiModeLabel}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOwnerLive((prev) => !prev)}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[8px] px-3.5 text-[13px] font-semibold transition cursor-pointer ${
            ownerLive
              ? "border border-[var(--border-loud)] bg-[var(--surface-card)] text-[var(--ink-solid)] hover:bg-[var(--surface-soft)]"
              : "bg-[var(--heat-100)] text-white shadow-[var(--shadow-heat)] hover:bg-[var(--heat-90)]"
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{ownerLive ? copy.returnAiBtn : copy.takeOverBtn}</span>
        </button>
      </div>

      {/* মেসেজ স্ট্রিম */}
      <div className="flex flex-1 flex-col gap-3 px-5 py-5 sm:px-7">
        {copy.messages.map((msg) => (
          <div
            key={msg.text}
            className={`max-w-[88%] rounded-[12px] px-4 py-2.5 text-[13px] leading-5 ${
              msg.from === "buyer"
                ? "self-start border border-[var(--border-faint)] bg-[var(--background-lighter)] text-[var(--ink-solid)]"
                : "self-end border border-[var(--heat-24)] bg-[var(--heat-4)] text-[var(--ink-solid)]"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {ownerLive && (
          <div className="max-w-[90%] self-end rounded-[12px] bg-[var(--ink-solid)] px-4 py-3 text-[13px] leading-5 text-[var(--background-base)]">
            {copy.humanMessage}
          </div>
        )}
      </div>

      {/* নিচের ইনপুট স্ট্যাটাস বার */}
      <div className="flex items-center justify-between gap-3 bg-[var(--background-lighter)] px-5 py-3 text-[12px] text-[var(--ink-64)] sm:px-7">
        <span>{ownerLive ? copy.inputHintHuman : copy.inputHintAi}</span>
        <Send className={`h-4 w-4 shrink-0 ${ownerLive ? "text-[var(--forest-ink)]" : "text-[var(--ink-48)]"}`} aria-hidden="true" />
      </div>
    </div>
  );
}

export function MobileOrdersPanel({ copy }: { copy: LandingSectionsCopy["mobile"] }) {
  const [selectedId, setSelectedId] = useState(copy.leads[0].id);
  const [confirmedIds, setConfirmedIds] = useState<string[]>([]);
  const active = copy.leads.find((lead) => lead.id === selectedId) ?? copy.leads[0];
  const isConfirmed = confirmedIds.includes(active.id);

  function toggleConfirm(id: string) {
    setConfirmedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="grid h-full grid-cols-1 divide-y divide-[var(--border-faint)] sm:grid-cols-12 sm:divide-x sm:divide-y-0">
      {/* বাম: লিড তালিকা */}
      <div className="divide-y divide-[var(--border-faint)] bg-[var(--surface-card)] sm:col-span-6">
        <div className="bg-[var(--background-lighter)] px-5 py-3 text-[12px] font-semibold text-[var(--ink-64)]">
          {copy.inboxTitle}
        </div>
        {copy.leads.map((lead) => {
          const selected = lead.id === active.id;
          const done = confirmedIds.includes(lead.id);
          return (
            <button
              key={lead.id}
              type="button"
              onClick={() => setSelectedId(lead.id)}
              className={`flex w-full items-start justify-between gap-2 px-5 py-3.5 text-left transition cursor-pointer ${
                selected ? "bg-[var(--heat-4)]" : "hover:bg-[var(--background-lighter)]"
              }`}
            >
              <div>
                <p className="text-[14px] font-semibold text-[var(--ink-solid)]">{lead.name}</p>
                <p className="mt-0.5 text-[12px] text-[var(--ink-64)]">{lead.area}</p>
              </div>
              <div className="text-right tabular-nums">
                <p className="text-[13px] font-semibold text-[var(--ink-solid)]">{lead.total}</p>
                <p className={`mt-0.5 text-[11px] font-medium ${done ? "text-[var(--forest-ink)]" : "text-[var(--ink-56)]"}`}>
                  {done ? copy.confirmedBtn : lead.time}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ডান: নির্বাচিত অর্ডার ডিটেইল ও কনফার্ম অ্যাকশন */}
      <div className="flex flex-col justify-between gap-5 bg-[var(--background-lighter)] p-5 sm:col-span-6 sm:p-6">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-[16px] font-semibold text-[var(--ink-solid)]">{active.name}</h4>
            <span className="text-[15px] font-semibold tabular-nums text-[var(--heat-ink)]">{active.total}</span>
          </div>
          <div className="space-y-2 border-t border-[var(--border-faint)] pt-3 text-[13px]">
            <div className="flex items-center gap-2 text-[var(--ink-72)]">
              <Phone className="h-3.5 w-3.5 text-[var(--ink-56)]" aria-hidden="true" />
              <span className="text-[var(--ink-56)]">{copy.phoneLabel}:</span>
              <span className="font-medium tabular-nums text-[var(--ink-solid)]">{active.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--ink-72)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--ink-56)]" aria-hidden="true" />
              <span className="text-[var(--ink-56)]">{copy.areaLabel}:</span>
              <span className="font-medium text-[var(--ink-solid)]">{active.area}</span>
            </div>
            <div className="pt-1">
              <p className="text-[12px] text-[var(--ink-56)]">{copy.itemLabel}</p>
              <p className="mt-0.5 font-medium text-[var(--ink-solid)]">{active.item}</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleConfirm(active.id)}
          className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] px-4 text-[13px] font-semibold transition cursor-pointer ${
            isConfirmed
              ? "border border-[var(--border-loud)] bg-[var(--surface-card)] text-[var(--forest-ink)]"
              : "bg-[var(--heat-100)] text-white shadow-[var(--shadow-heat)] hover:bg-[var(--heat-90)]"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>{isConfirmed ? copy.confirmedBtn : copy.confirmBtn}</span>
        </button>
      </div>
    </div>
  );
}

export function OneLineEmbedPanel({ copy }: { copy: LandingSectionsCopy["embed"] }) {
  const [platformId, setPlatformId] = useState(copy.platforms[0].id);
  const [copyState, setCopyState] = useState<"idle" | "copying" | "copied">("idle");
  const timerRef = useRef<number | undefined>(undefined);
  const active = copy.platforms.find((p) => p.id === platformId) ?? copy.platforms[0];

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  async function handleCopy() {
    setCopyState("copying");
    try {
      await navigator.clipboard.writeText(active.snippet);
    } catch {
      // ক্লিপবোর্ড ব্লক থাকলে চুপচাপ চলবে
    }
    setCopyState("copied");
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
  }

  return (
    <div className="flex h-full flex-col justify-between divide-y divide-[var(--border-faint)] bg-[var(--surface-card)]">
      {/* প্ল্যাটফর্ম বাছাই */}
      <div className="flex flex-wrap items-center gap-2 bg-[var(--background-lighter)] px-5 py-3.5 sm:px-7">
        {copy.platforms.map((platform) => {
          const selected = platform.id === active.id;
          return (
            <button
              key={platform.id}
              type="button"
              onClick={() => setPlatformId(platform.id)}
              className={`min-h-[34px] rounded-[8px] border px-3 text-[13px] font-medium transition cursor-pointer ${
                selected
                  ? "border-[var(--heat-100)] bg-[var(--heat-12)] text-[var(--heat-ink)]"
                  : "border-[var(--border-faint)] bg-[var(--surface-card)] text-[var(--ink-72)] hover:border-[var(--border-loud)]"
              }`}
            >
              {platform.label}
            </button>
          );
        })}
      </div>

      {/* ১-লাইনের এমবেড স্ক্রিপ্ট (কোনো Monospace ফন্ট নয়) */}
      <div className="flex flex-1 flex-col justify-center gap-4 px-5 py-6 sm:px-7">
        <p className="text-[13px] font-medium text-[var(--ink-72)]">{active.hint}</p>
        <div className="rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] p-4">
          <p className="break-all text-[13px] font-medium leading-6 text-[var(--ink-solid)]">
            {active.snippet}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[12px] font-medium text-[var(--forest-ink)]">{copy.speedNote}</span>
          <button
            type="button"
            disabled={copyState === "copying"}
            onClick={handleCopy}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-[8px] bg-[var(--heat-100)] px-4 text-[13px] font-semibold text-white shadow-[var(--shadow-heat)] transition hover:bg-[var(--heat-90)] disabled:opacity-60 cursor-pointer"
          >
            {copyState === "copying" ? (
              <ButtonLoader />
            ) : copyState === "copied" ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copyState === "copied" ? copy.copiedBtn : copy.copyBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

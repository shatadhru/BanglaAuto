/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AiAgentDropdown.tsx):
 * ১. মেনু খোলা-বন্ধ করে ব্রাউজারের নেটিভ Popover API (popover="auto"):
 *    বাইরে ক্লিক ও Escape-এ নিজে থেকেই বন্ধ হয়, তাই কাস্টম ইভেন্ট
 *    লিসেনার বা ফোকাস-ট্র্যাপ বাগের ঝুঁকি নেই।
 * ২. ক্লিপবোর্ডে যা কপি হয় তা AiAgentData.ts-এর স্ট্যাটিক টেমপ্লেট —
 *    কোনো API Key বা গোপন টোকেন নেই। ক্লিপবোর্ড ব্লক থাকলে try/catch
 *    দিয়ে চুপচাপ হ্যান্ডেল করা হয়।
 * ৩. লোগো ইমেজ প্রজেক্টের নিজস্ব public/logos/ ফোল্ডার থেকে আসে।
 * ============================================================
 */

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { aiAgentList, type AiAgent } from "@/components/hero/AiAgentData";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { getHeroCopy } from "@/lib/i18n/hero-messages";

// ব্রাউজারের Invoker Commands API: বাটন নিজেই popover খোলে/বন্ধ করে
const invokerProps = { commandfor: "agent-menu", command: "toggle-popover" } as Record<string, string>;

export function AiAgentDropdown() {
  const { language } = useLanguage();
  const copy = getHeroCopy(language);
  const [isOpen, setIsOpen] = useState(false);
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  async function handleCopyAgent(agent: AiAgent) {
    const promptText = language === "en" ? agent.promptEn : agent.promptBn;
    menuRef.current?.hidePopover();
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedName(agent.name);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedName(null), 2200);
    } catch {
      // ক্লিপবোর্ড ব্লক থাকলে কিছু করার নেই
    }
  }

  return (
    <div>
      <button
        type="button"
        {...invokerProps}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-card)] px-3.5 text-[14px] font-medium text-[var(--ink-solid)] shadow-[var(--shadow-card)] transition hover:border-[var(--border-loud)] cursor-pointer sm:w-auto"
      >
        <span className="flex -space-x-2" aria-hidden="true">
          {aiAgentList.map((agent) => (
            <Image key={agent.id} src={agent.logo} alt="" width={24} height={24} className="h-6 w-6 rounded-full border border-[var(--border-loud)] bg-white object-cover ring-2 ring-[var(--surface-card)]" />
          ))}
        </span>
        <span aria-live="polite">{copiedName ? `${copy.copiedLabel}: ${copiedName}` : copy.connectLabel}</span>
        {copiedName ? <Check className="h-4 w-4 text-[var(--forest-ink)]" aria-hidden="true" /> : <ChevronDown className={`h-4 w-4 text-[var(--ink-64)] transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />}
      </button>

      <div
        id="agent-menu"
        ref={menuRef}
        popover="auto"
        className="agent-menu"
        onToggle={(event) => setIsOpen((event.nativeEvent as ToggleEvent).newState === "open")}
      >
        <p className="px-2.5 py-1.5 text-[12px] font-medium text-[var(--ink-64)]">{copy.copyHint}</p>
        {aiAgentList.map((agent) => (
          <button key={agent.id} type="button" onClick={() => handleCopyAgent(agent)} className="flex w-full items-center gap-3 rounded-[8px] px-2.5 py-2 text-left transition hover:bg-[var(--surface-soft)] cursor-pointer">
            <Image src={agent.logo} alt="" width={28} height={28} className="h-7 w-7 rounded-[7px] bg-white object-cover" />
            <span>
              <span className="block text-[14px] font-medium text-[var(--ink-solid)]">{agent.name}</span>
              <span className="block text-[12px] text-[var(--ink-64)]">{agent.tag}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

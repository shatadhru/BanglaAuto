/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AiAgentDropdown.tsx):
 * ১. shadcn DropdownMenu ব্যবহার করা হয়েছে — কোনো কাস্টম CSS নেই।
 * ২. ক্লিপবোর্ডে শুধু AiAgentData.ts-এর স্ট্যাটিক প্রম্পট কপি হয়।
 * ============================================================
 */

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import { aiAgentList, type AiAgent } from "@/components/hero/AiAgentData";
import { useLanguage } from "@/components/i18n/LanguageContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getHeroCopy } from "@/lib/i18n/hero-messages";

export function AiAgentDropdown() {
  const { language } = useLanguage();
  const copy = getHeroCopy(language);
  const [isOpen, setIsOpen] = useState(false);
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  async function handleCopyAgent(agent: AiAgent) {
    const promptText = language === "en" ? agent.promptEn : agent.promptBn;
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
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-border bg-card px-3.5 text-sm font-medium text-foreground shadow-[var(--shadow-card)] transition hover:border-[var(--border-loud)] cursor-pointer sm:w-auto"
        >
          <span className="flex -space-x-2" aria-hidden="true">
            {aiAgentList.map((agent) => (
              <Image key={agent.id} src={agent.logo} alt="" width={24} height={24} className="h-6 w-6 rounded-full border border-[var(--border-loud)] bg-white object-cover ring-2 ring-card" />
            ))}
          </span>
          <span aria-live="polite">{copiedName ? `${copy.copiedLabel}: ${copiedName}` : copy.connectLabel}</span>
          {copiedName ? <Check className="h-4 w-4 text-[var(--forest-ink)]" aria-hidden="true" /> : <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72 p-1.5">
        <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">{copy.copyHint}</DropdownMenuLabel>
        {aiAgentList.map((agent) => (
          <DropdownMenuItem key={agent.id} onSelect={() => handleCopyAgent(agent)} className="flex items-center gap-3 rounded-lg px-2.5 py-2 cursor-pointer">
            <Image src={agent.logo} alt="" width={28} height={28} className="h-7 w-7 rounded-[7px] bg-white object-cover" />
            <span>
              <span className="block text-sm font-medium text-foreground">{agent.name}</span>
              <span className="block text-xs text-muted-foreground">{agent.tag}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

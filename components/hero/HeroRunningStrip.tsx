/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeroRunningStrip.tsx):
 * ১. Pure CSS-এ চলমান আইকন ও আসল কোম্পানি লোগো স্ট্রিপ (০ KB JS লুপ)।
 * ২. সব লোগো প্রজেক্টের নিজস্ব public/logos/ ফোল্ডার থেকে আসে।
 * ৩. হোভার করলে নিজেই পজ হয় এবং reduced-motion মেনে চলে।
 * ============================================================
 */

"use client";

import Image from "next/image";
import { DatabaseZap, MessageCircleMore, ShieldCheck, Smartphone, WalletCards, Zap } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageContext";

export function HeroRunningStrip() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const items = [
    { label: "Claude", logo: "/logos/claude.png" },
    { label: isEn ? "Free Live Chat" : "ফ্রি লাইভ চ্যাট", Icon: MessageCircleMore },
    { label: "ChatGPT", logo: "/logos/chatgpt.png" },
    { label: isEn ? "Real Shop Data" : "আসল প্রোডাক্ট ডেটা", Icon: DatabaseZap },
    { label: "Gemini", logo: "/logos/gemini.png" },
    { label: isEn ? "Mobile Ready" : "মোবাইল সাপোর্ট", Icon: Smartphone },
    { label: "Cursor", logo: "/logos/cursor.png" },
    { label: isEn ? "bKash Billing" : "বিকাশ বিলিং", Icon: WalletCards },
    { label: isEn ? "Fast 1-Credit Tier" : "ফাস্ট ১-ক্রেডিট", Icon: Zap },
    { label: isEn ? "Spam Protected" : "স্প্যাম প্রটেক্টেড", Icon: ShieldCheck },
  ];

  // নিরবচ্ছিন্ন লুপের জন্য দুইবার রেন্ডার করা হয়
  const loopList = [...items, ...items];

  return (
    <div
      aria-label={isEn ? "Supported AI agents and core capabilities" : "সাপোর্টেড AI এজেন্ট ও ফিচারসমূহ"}
      className="hero-marquee-wrap relative z-20 mx-auto mt-8 w-full max-w-[860px] overflow-hidden py-1"
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      <div className="hero-marquee-track items-center gap-3">
        {loopList.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            aria-hidden={idx >= items.length}
            className="inline-flex shrink-0 items-center gap-2 rounded-[999px] border border-[var(--border-faint)] bg-[var(--surface-card)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink-88)] transition-colors hover:border-[var(--heat-48)] hover:text-[var(--ink-solid)]"
          >
            {item.logo ? (
              <Image
                src={item.logo}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 rounded-full bg-white object-cover"
              />
            ) : (
              item.Icon && <item.Icon className="h-3.5 w-3.5 text-[var(--heat-ink)]" aria-hidden="true" />
            )}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

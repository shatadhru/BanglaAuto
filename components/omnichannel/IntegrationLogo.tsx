/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - IntegrationLogo.tsx):
 * ১. শুধু প্রজেক্টের লোকাল public/logos/ ফোল্ডারের যাচাইকৃত SVG/PNG
 *    লোড করে — কোনো বাহ্যিক CDN রিকোয়েস্ট বা অবিশ্বস্ত ইমেজ নেই।
 * ============================================================
 */

"use client";

import Image from "next/image";
import { Flame, MessageCircle } from "lucide-react";
import type { IntegrationNode } from "@/lib/i18n/omnichannel-data";

export function IntegrationLogo({
  node,
  size = 24,
}: {
  node: IntegrationNode;
  size?: number;
}) {
  if (node.id === "ai-assistant") {
    return (
      <span
        className="flex items-center justify-center rounded-[10px] bg-[var(--heat-100)] text-white shadow-[var(--shadow-heat)]"
        style={{ width: size + 14, height: size + 14 }}
        aria-hidden="true"
      >
        <Flame style={{ width: size, height: size }} />
      </span>
    );
  }

  if (node.id === "webchat") {
    return (
      <span
        className="flex items-center justify-center rounded-[8px] bg-[var(--heat-12)] text-[var(--heat-100)]"
        style={{ width: size + 8, height: size + 8 }}
        aria-hidden="true"
      >
        <MessageCircle style={{ width: Math.round(size * 0.78), height: Math.round(size * 0.78) }} />
      </span>
    );
  }

  if (!node.logoPath) return null;

  return (
    <span
      className="flex shrink-0 items-center justify-center"
      style={{ width: size + 6, height: size + 6 }}
    >
      <Image
        src={node.logoPath}
        alt={node.name}
        width={size}
        height={size}
        unoptimized={node.logoPath.endsWith(".svg")}
        className={`object-contain ${node.invertInDark ? "dark:invert" : ""}`}
        style={{ width: size, height: size }}
      />
    </span>
  );
}

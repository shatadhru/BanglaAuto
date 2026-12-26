/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - ServiceCell.tsx):
 * ১. রিইউজেবল সার্ভিস গ্রিড সেল; শুধু স্ট্যাটিক কপি ও আইকন দেখায়।
 * ২. হোভার স্টেট লোকাল, কোনো বাহ্যিক স্ক্রিপ্ট বা API কল নেই।
 * ============================================================
 */

"use client";

import type { ReactNode } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";

type ServiceCellProps = {
  icon: ReactNode;
  iconBgClass: string;
  tag: string;
  tagTone: "heat" | "forest" | "bluetron" | "honey";
  title: string;
  description: string;
  visual: ReactNode;
  className?: string;
  onHoverChange: (active: boolean) => void;
};

export function ServiceCell({
  icon,
  iconBgClass,
  tag,
  tagTone,
  title,
  description,
  visual,
  className = "",
  onHoverChange,
}: ServiceCellProps) {
  return (
    <article
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      className={`flex flex-col justify-between transition-colors hover:bg-[var(--surface-card)] ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className={`flex h-10 w-10 items-center justify-center rounded-[10px] ${iconBgClass}`}>
            {icon}
          </span>
          <StatusBadge tone={tagTone}>{tag}</StatusBadge>
        </div>
        <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.015em] text-[var(--ink-solid)]">
          {title}
        </h3>
        <p className="mt-2 max-w-[46ch] text-[15px] leading-6 text-[var(--ink-72)]">
          {description}
        </p>
      </div>
      {visual}
    </article>
  );
}

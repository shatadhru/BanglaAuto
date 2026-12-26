/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - StatusBadge.tsx):
 * ১. tone প্রপটি একটি নির্দিষ্ট allow-list (Record<BadgeTone, string>)
 *    দিয়ে ম্যাপ করা, যাতে অজানা স্টাইল ভ্যালু ইনজেক্ট না হয়।
 * ২. শুধু প্লেইন টেক্সট/React children দেখায়।
 * ============================================================
 */

import type { ReactNode } from "react";

type BadgeTone = "heat" | "forest" | "honey" | "crimson" | "bluetron" | "amethyst" | "neutral";

type StatusBadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
};

const toneStyleMap: Record<BadgeTone, string> = {
  heat: "bg-[var(--heat-12)] text-[var(--heat-ink)] border-[var(--heat-24)]",
  forest: "bg-[color-mix(in_srgb,var(--accent-forest)_14%,transparent)] text-[var(--forest-ink)] border-transparent",
  honey: "bg-[color-mix(in_srgb,var(--accent-honey)_16%,transparent)] text-[var(--honey-ink)] border-transparent",
  crimson: "bg-[color-mix(in_srgb,var(--accent-crimson)_14%,transparent)] text-[var(--crimson-ink)] border-transparent",
  bluetron: "bg-[color-mix(in_srgb,var(--accent-bluetron)_14%,transparent)] text-[var(--bluetron-ink)] border-transparent",
  amethyst: "bg-[color-mix(in_srgb,var(--accent-amethyst)_14%,transparent)] text-[var(--amethyst-ink)] border-transparent",
  neutral: "bg-[var(--surface-soft)] text-[var(--ink-72)] border-[var(--border-faint)]",
};

export function StatusBadge({ children, tone = "neutral" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[999px] border px-2.5 py-0.5 text-[12px] font-medium leading-5 ${toneStyleMap[tone]}`}
    >
      {children}
    </span>
  );
}

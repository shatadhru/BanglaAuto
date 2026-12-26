/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - SurfaceCard.tsx):
 * ১. এটি শুধু স্ট্রাকচারাল লেআউট কম্পোনেন্ট; কোনো ডেটা ফেচ বা
 *    অপনারাইজড কোড এক্সিকিউশন করে না।
 * ২. শুধু নিরাপদ React children প্রদর্শন করে (XSS সুরক্ষিত)।
 * ============================================================
 */

import type { ReactNode } from "react";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
  subtle?: boolean;
};

export function SurfaceCard({
  children,
  className = "",
  subtle = false,
}: SurfaceCardProps) {
  const surfaceClass = subtle
    ? "bg-[var(--background-lighter)]"
    : "bg-[var(--surface-card)] shadow-[var(--shadow-card)]";

  return (
    <div
      className={`rounded-[12px] border border-[var(--border-faint)] p-5 ${surfaceClass} ${className}`}
    >
      {children}
    </div>
  );
}

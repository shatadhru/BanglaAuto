/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - FloatingWidgetDemo.tsx):
 * ১. ডান নিচের ভাসমান চ্যাট উইজেট প্রিভিউ; কোনো আসল সার্ভার কল বা
 *    কুকি ব্যবহার করা হয় না।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { MessageSquare, X } from "lucide-react";

export function FloatingWidgetDemo({
  title,
  greeting,
}: {
  title: string;
  greeting: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {isOpen && (
        <div className="w-72 rounded-[12px] border border-[var(--border-faint)] bg-[var(--surface-card)] p-4 shadow-[var(--shadow-card)]">
          <p className="text-[13px] font-semibold text-[var(--ink-solid)]">
            {title}
          </p>
          <p className="mt-2 text-[13px] leading-5 text-[var(--ink-72)]">
            {greeting}
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={title}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--heat-100)] text-white shadow-[var(--shadow-heat)] transition duration-200 hover:bg-[var(--heat-90)] cursor-pointer"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>
    </div>
  );
}

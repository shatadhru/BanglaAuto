/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeroGridBackdrop.tsx):
 * ১. আর্কিটেকচারাল ১px গ্রিড ও আসল 2D Canvas হিট-ম্যাট্রিক্স একত্র করে।
 * ২. কোনো ভারী থার্ড-পার্টি প্যাকেজ বা ইউজার ইনপুট নেই; পুরোটাই
 *    aria-hidden হওয়ায় স্ক্রিন-রিডারে বাড়তি টেক্সট যায় না।
 * ============================================================
 */

import { HeatMatrixCanvas } from "@/components/hero/HeatMatrixCanvas";

export function HeroGridBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* সূক্ষ্ম ৯৬px আর্কিটেকচারাল গ্রিড লাইন */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border-faint) 1px, transparent 1px), linear-gradient(to bottom, var(--border-faint) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      {/* Firecrawl-স্টাইলের আসল 2D Canvas ফ্লিকারিং ডট ও মাউস হিট ট্রেইল */}
      <HeatMatrixCanvas />
    </div>
  );
}

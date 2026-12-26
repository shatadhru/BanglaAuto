/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - ColorSection.tsx):
 * ১. শুধু স্ট্যাটিক কালার সোয়াচ দেখায়; কোনো বাহ্যিক ডেটা বা ইউজার
 *    ইনপুট ব্যবহার করা হয়নি।
 * ২. প্রতিটি রঙ CSS ভেরিয়েবল থেকে আসে, তাই লাইট/ডার্ক থিম বদলালে
 *    কোনো JS রি-রেন্ডার ছাড়াই নিরাপদে রঙ বদলে যায়।
 * ============================================================
 */

import { SurfaceCard } from "@/components/ui/SurfaceCard";

const colorGroupList = [
  {
    name: "Heat Brand Scale",
    items: [
      { label: "--heat-100", cssVar: "var(--heat-100)", note: "প্রধান বাটন ও হাইলাইট" },
      { label: "--heat-48", cssVar: "var(--heat-48)", note: "ফোকাস রিং ও অ্যাকটিভ বর্ডার" },
      { label: "--heat-24", cssVar: "var(--heat-24)", note: "হালকা বর্ডার হাইলাইট" },
      { label: "--heat-12", cssVar: "var(--heat-12)", note: "ব্যাজ ও চিপ ব্যাকগ্রাউন্ড" },
    ],
  },
  {
    name: "Surfaces & Borders",
    items: [
      { label: "--background-base", cssVar: "var(--background-base)", note: "মূল পেজ ক্যানভাস" },
      { label: "--background-lighter", cssVar: "var(--background-lighter)", note: "সাইডবার ও সেকেন্ডারি সারফেস" },
      { label: "--surface-card", cssVar: "var(--surface-card)", note: "কার্ড ও মডাল" },
      { label: "--border-faint", cssVar: "var(--border-faint)", note: "হেয়ারলাইন বর্ডার" },
    ],
  },
  {
    name: "Semantic Accents",
    items: [
      { label: "--accent-forest", cssVar: "var(--accent-forest)", note: "অ্যাপ্রুভড / সফল" },
      { label: "--accent-honey", cssVar: "var(--accent-honey)", note: "পেন্ডিং / সতর্কতা" },
      { label: "--accent-crimson", cssVar: "var(--accent-crimson)", note: "এরর / ক্রেডিট শেষ" },
      { label: "--accent-bluetron", cssVar: "var(--accent-bluetron)", note: "তথ্য / লিংক" },
      { label: "--accent-amethyst", cssVar: "var(--accent-amethyst)", note: "Pro মডেল / BYOK" },
    ],
  },
];

export function ColorSection() {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-[16px] font-semibold text-[var(--ink-solid)]">
          ১. কালার প্যালেট (Display-P3 Light &amp; Dark)
        </h2>
        <p className="text-[13px] text-[var(--ink-56)]">
          DESIGN (1).md ও DESIGNDarkmood.md থেকে নেওয়া আসল টোকেন।
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {colorGroupList.map((colorGroup) => (
          <SurfaceCard key={colorGroup.name} subtle>
            <h3 className="mb-3 text-[13px] font-semibold text-[var(--ink-72)]">
              {colorGroup.name}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {colorGroup.items.map((swatch) => (
                <div
                  key={swatch.label}
                  className="flex flex-col overflow-hidden rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-card)]"
                >
                  <div
                    className="h-14 w-full border-b border-[var(--border-faint)]"
                    style={{ backgroundColor: swatch.cssVar }}
                  />
                  <div className="flex flex-col gap-0.5 p-2.5">
                    <span className="text-[12px] font-medium text-[var(--ink-solid)]">
                      {swatch.label}
                    </span>
                    <span className="text-[12px] text-[var(--ink-56)]">
                      {swatch.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>
        ))}
      </div>
    </section>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - TypeAndScaleSection.tsx):
 * ১. শুধু টাইপোগ্রাফি, রেডিয়াস ও স্পেসিংয়ের স্ট্যাটিক উদাহরণ।
 * ২. কোনো ডাইনামিক HTML বা ইউজার ইনপুট এখানে প্রসেস করা হয় না।
 * ============================================================
 */

import { SurfaceCard } from "@/components/ui/SurfaceCard";

const radiusList = [
  { name: "xs · 4px", value: "4px" },
  { name: "sm · 6px", value: "6px" },
  { name: "md · 8px", value: "8px" },
  { name: "lg · 10px", value: "10px" },
  { name: "xl · 12px", value: "12px" },
  { name: "pill · 999px", value: "999px" },
];

export function TypeAndScaleSection() {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-[16px] font-semibold text-[var(--ink-solid)]">
          ৩. টাইপোগ্রাফি ও কর্নার রেডিয়াস
        </h2>
        <p className="text-[13px] text-[var(--ink-56)]">
          বাংলা ফন্ট (Hind Siliguri) ও ইংরেজি ফন্ট (Instrument Sans)।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SurfaceCard>
          <div className="flex flex-col gap-3">
            <div>
              <span className="text-[12px] text-[var(--ink-64)]">
                Heading · 24px / 600
              </span>
              <p className="text-[24px] font-semibold leading-8 text-[var(--ink-solid)]">
                আপনার শপের AI সেলস অ্যাসিস্ট্যান্ট
              </p>
            </div>
            <div>
              <span className="text-[12px] text-[var(--ink-64)]">
                Section Heading · 14px / 500
              </span>
              <p className="text-[14px] font-medium text-[var(--ink-solid)]">
                আজকের অর্ডার লিড ও ক্রেডিট ব্যবহার
              </p>
            </div>
            <div>
              <span className="text-[12px] text-[var(--ink-64)]">
                Body · 14px / 400 / 20px
              </span>
              <p className="text-[14px] text-[var(--ink-72)]">
                ফ্রি FAQ ক্যাশ ও pgvector সার্চ ব্যবহার করে আপনার API খরচ ৮০% পর্যন্ত কমান।
              </p>
            </div>
            <div>
              <span className="text-[12px] text-[var(--ink-64)]">
                Subheading Mono · 13px / 500
              </span>
              <p className="text-[13px] font-semibold tabular-nums text-[var(--heat-ink)]">
                1,000 Credits · Fast Tier · ৳1,000/mo
              </p>
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <h3 className="mb-3 text-[13px] font-semibold text-[var(--ink-72)]">
            Corner Radii Scale
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {radiusList.map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center gap-2 border border-[var(--border-faint)] bg-[var(--surface-soft)] p-3 text-center"
                style={{ borderRadius: item.value }}
              >
                <div
                  className="h-8 w-8 border border-[var(--heat-48)] bg-[var(--heat-12)]"
                  style={{ borderRadius: item.value }}
                />
                <span className="text-[11px] font-medium text-[var(--ink-72)]">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}

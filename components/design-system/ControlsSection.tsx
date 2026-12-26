/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - ControlsSection.tsx):
 * ১. এটি শুধু ইউআই প্রদর্শনের (showcase) কম্পোনেন্ট; এখানে কোনো
 *    আসল API কল বা বিকাশ পেমেন্ট সাবমিট হয় না।
 * ২. সব বাটন, ব্যাজ, ইনপুট ও ক্রেডিট মিটার আলাদা রিইউজেবল
 *    components/ui/ ফোল্ডার থেকে ইমপোর্ট করা হয়েছে।
 * ============================================================
 */

import { AppButton } from "@/components/ui/AppButton";
import { CreditMeter } from "@/components/ui/CreditMeter";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { TextField } from "@/components/ui/TextField";

export function ControlsSection() {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-[16px] font-semibold text-[var(--ink-solid)]">
          ২. কম্পোনেন্ট সমূহ (Buttons, Badges, Inputs, Credit Meter)
        </h2>
        <p className="text-[13px] text-[var(--ink-56)]">
          পুরো SaaS ড্যাশবোর্ডে বারবার ব্যবহারের জন্য প্রস্তুত।
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SurfaceCard>
          <h3 className="mb-3 text-[13px] font-semibold text-[var(--ink-72)]">
            Buttons
          </h3>
          <div className="flex flex-wrap items-center gap-2.5">
            <AppButton variant="primary">Renew via bKash</AppButton>
            <AppButton variant="secondary">Personal Team</AppButton>
            <AppButton variant="ghost">Cancel</AppButton>
            <AppButton variant="danger" size="sm">Delete Bot</AppButton>
          </div>
          <h3 className="mb-3 mt-5 text-[13px] font-semibold text-[var(--ink-72)]">
            Status Badges
          </h3>
          <div className="flex flex-wrap gap-2">
            <StatusBadge tone="heat">Fast · 1 Credit</StatusBadge>
            <StatusBadge tone="forest">Approved</StatusBadge>
            <StatusBadge tone="honey">Pending TxID</StatusBadge>
            <StatusBadge tone="crimson">Out of Credit</StatusBadge>
            <StatusBadge tone="bluetron">Smart Bangla</StatusBadge>
            <StatusBadge tone="amethyst">BYOK Active</StatusBadge>
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <h3 className="mb-3 text-[13px] font-semibold text-[var(--ink-72)]">
            Inputs &amp; Credit Meter
          </h3>
          <div className="flex flex-col gap-3.5">
            <TextField
              id="demo-bkash-txid"
              label="bKash Transaction ID"
              placeholder="উদাহরণ: BKD8X92Q1A"
              helperText="অ্যাডমিন অ্যাপ্রুভ করলে ৩০ দিনের মেয়াদ যোগ হবে।"
            />
            <CreditMeter
              label="মাসিক রিপ্লাই ক্রেডিট"
              usedCredits={620}
              totalCredits={1000}
            />
            <CreditMeter
              label="সতর্কতা উদাহরণ (৯০%+)"
              usedCredits={940}
              totalCredits={1000}
            />
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}

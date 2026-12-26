/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - CreditMeter.tsx):
 * ১. ব্যবহারকারীর ক্রেডিট দেখানোর জন্য শুধু রিড-অনলি ডিসপ্লে কম্পোনেন্ট।
 *    ব্রাউজার থেকে কোনো ক্রেডিট কাটা বা বাড়ানো হয় না।
 * ২. শূন্য দিয়ে ভাগ (divide by zero) ও ১০০%-এর বেশি প্রগ্রেস বার আটকাতে
 *    নিরাপদ Math.min / Math.max সীমা ব্যবহার করা হয়েছে।
 * ============================================================
 */

type CreditMeterProps = {
  label: string;
  usedCredits: number;
  totalCredits: number;
};

export function CreditMeter({
  label,
  usedCredits,
  totalCredits,
}: CreditMeterProps) {
  const safeTotal = Math.max(totalCredits, 1);
  const safeUsed = Math.min(Math.max(usedCredits, 0), safeTotal);
  const remainingCredits = safeTotal - safeUsed;
  const usedPercent = Math.round((safeUsed / safeTotal) * 100);
  const barColor =
    usedPercent >= 90 ? "bg-[var(--accent-crimson)]" : "bg-[var(--heat-100)]";

  return (
    <div className="flex flex-col gap-2 rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-[var(--ink-88)]">
          {label}
        </span>
        <span className="text-[13px] font-semibold tabular-nums text-[var(--ink-solid)]">
          {remainingCredits.toLocaleString("en-US")} / {safeTotal.toLocaleString("en-US")}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-[999px] bg-[var(--surface-soft)]">
        <div
          className={`h-full rounded-[999px] transition-all duration-200 ease-out ${barColor}`}
          style={{ width: `${usedPercent}%` }}
        />
      </div>
      <p className="text-[12px] text-[var(--ink-56)]">
        ব্যবহার হয়েছে {usedPercent}% · প্রতি মাসে ক্রেডিট রিসেট হয়
      </p>
    </div>
  );
}

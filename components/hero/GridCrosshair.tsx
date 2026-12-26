/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - GridCrosshair.tsx):
 * ১. শুধু স্ট্যাটিক আর্কিটেকচারাল গ্রিড ক্রসহেয়ার (+) চিহ্ন।
 * ২. ডেকোরেটিভ এলিমেন্ট হওয়ায় aria-hidden="true" দেওয়া আছে।
 * ============================================================
 */

export function GridCrosshair({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-4 w-4 items-center justify-center text-[var(--ink-32)] select-none ${className}`}
    >
      <svg viewBox="0 0 15 15" fill="none" className="h-3.5 w-3.5">
        <path
          d="M7.5 1v13M1 7.5h13"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

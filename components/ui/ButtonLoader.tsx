/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - components/ui/ButtonLoader.tsx):
 * ১. Pure CSS + ভেক্টর SVG লোডার — কোনো বাড়তি npm প্যাকেজ বা
 *    জাভাস্ক্রিপ্ট টাইমার নেই।
 * ২. ডেকোরেটিভ স্পিনারে aria-hidden="true" রাখা হয়েছে।
 * ============================================================
 */

export function ButtonLoader({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`animate-spin ${className}`}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2.5"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

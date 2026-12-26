/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AppButton.tsx):
 * ১. ডিফল্ট type="button" রাখা হয়েছে, যাতে ফর্মের ভেতরে ভুল করে
 *    অযাচিত Submit রিকোয়েস্ট না যায়।
 * ২. শুধু নির্দিষ্ট স্টাইল ভ্যারিয়েন্ট allow-list থেকে ক্লাস নেওয়া হয়;
 *    ইউজার ইনপুট দিয়ে অজানা CSS ক্লাস ইনজেক্ট করা যাবে না।
 * ৩. কোনো HTML স্ট্রিং রেন্ডার করা হয় না (শুধু নিরাপদ React children)।
 * ============================================================
 */

import type { ButtonHTMLAttributes } from "react";
import { ButtonLoader } from "@/components/ui/ButtonLoader";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type AppButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

const variantStyleMap: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--heat-100)] text-[var(--ink-on-heat)] shadow-[var(--shadow-heat)] hover:bg-[var(--heat-90)] hover:shadow-[var(--shadow-heat-hover)]",
  secondary:
    "bg-[var(--surface-soft)] text-[var(--ink-solid)] border border-[var(--border-faint)] hover:border-[var(--border-loud)]",
  ghost:
    "bg-transparent text-[var(--ink-72)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink-solid)]",
  danger:
    "bg-[var(--accent-crimson)] text-white hover:opacity-90",
};

const sizeStyleMap: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px] rounded-[8px]",
  md: "h-9 px-3.5 text-[14px] rounded-[10px]",
  lg: "h-11 px-5 text-[15px] rounded-[10px]",
};

export function AppButton({
  variant = "primary",
  size = "md",
  type = "button",
  loading = false,
  disabled,
  className = "",
  children,
  ...restProps
}: AppButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-medium transition duration-200 ease-out cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-48)] ${variantStyleMap[variant]} ${sizeStyleMap[size]} ${className}`}
      {...restProps}
    >
      {loading && <ButtonLoader />}
      {children}
    </button>
  );
}

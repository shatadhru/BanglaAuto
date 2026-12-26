/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - TextField.tsx):
 * ১. React নিজেই ইনপুট ভ্যালু ও এরর টেক্সট এস্কেপ করে, তাই XSS ঝুঁকি কম।
 * ২. মনে রাখতে হবে: ক্লায়েন্টের ফর্ম ভ্যালিডেশন কখনোই চূড়ান্ত নিরাপত্তা নয়;
 *    আসল ইনপুট যাচাই সবসময় সার্ভার API রাউটে করতে হবে।
 * ============================================================
 */

import type { InputHTMLAttributes } from "react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helperText?: string;
  errorText?: string;
};

export function TextField({
  label,
  helperText,
  errorText,
  id,
  className = "",
  ...restProps
}: TextFieldProps) {
  const inputBorderClass = errorText
    ? "border-[var(--accent-crimson)] focus-visible:ring-[var(--accent-crimson)]"
    : "border-[var(--border-faint)] focus-visible:border-[var(--heat-100)] focus-visible:ring-[var(--heat-24)]";

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[13px] font-medium text-[var(--ink-88)]"
      >
        {label}
      </label>
      <input
        id={id}
        className={`h-10 w-full rounded-[10px] border bg-[var(--surface-card)] px-3 text-[14px] text-[var(--ink-solid)] placeholder:text-[var(--ink-48)] transition duration-150 focus-visible:outline-none focus-visible:ring-2 ${inputBorderClass} ${className}`}
        {...restProps}
      />
      {errorText ? (
        <p className="text-[12px] text-[var(--accent-crimson)]">{errorText}</p>
      ) : helperText ? (
        <p className="text-[12px] text-[var(--ink-56)]">{helperText}</p>
      ) : null}
    </div>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - PasswordInput.tsx):
 * ১. Modern Web Guidance মেনে সঠিক autocomplete (current-password /
 *    new-password) ও পাসওয়ার্ড পেস্ট সুবিধা চালু রাখা হয়েছে।
 * ২. Show/Hide বাটনে type="button" থাকায় ভুলবশত ফর্ম সাবমিট হয় না।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { getPasswordScore } from "@/lib/auth/auth-helpers";

type PasswordInputProps = {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  showStrength?: boolean;
  isEn?: boolean;
};

export function PasswordInput({
  id,
  name,
  label,
  value,
  onChange,
  autoComplete,
  showStrength = false,
  isEn = false,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const score = showStrength ? getPasswordScore(value) : 0;
  const labels = isEn
    ? ["Too short", "Weak", "Fair", "Good", "Strong"]
    : ["খুব ছোট", "দুর্বল", "মোটামুটি", "ভালো", "শক্তিশালী"];

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-[var(--ink-88)]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          required
          minLength={8}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full rounded-[10px] border border-[var(--border-faint)] bg-[var(--background-lighter)] pl-3.5 pr-11 text-[14px] text-[var(--ink-solid)] transition focus-visible:border-[var(--heat-100)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--heat-24)]"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-[8px] text-[var(--ink-64)] hover:text-[var(--ink-solid)] cursor-pointer"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {showStrength && value.length > 0 && (
        <div className="mt-1 flex items-center gap-2">
          <div className="grid flex-1 grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-1.5 rounded-full ${
                  score >= step ? "bg-[var(--heat-100)]" : "bg-[var(--border-faint)]"
                }`}
              />
            ))}
          </div>
          <span className="text-[12px] font-medium text-[var(--ink-64)]">
            {labels[score]}
          </span>
        </div>
      )}
    </div>
  );
}

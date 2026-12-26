/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AnimatedServiceIcons.tsx):
 * ১. ইতিমধ্যে ইনস্টল থাকা motion/react দিয়ে তৈরি হালকা ভেক্টর লাইন আইকন
 *    (০ KB বাড়তি npm প্যাকেজ)।
 * ২. সব ডেকোরেটিভ SVG-তে aria-hidden="true" এবং useReducedMotion() আছে।
 * ============================================================
 */

"use client";

import { motion, useReducedMotion } from "motion/react";

type AnimIconProps = {
  active?: boolean;
  className?: string;
};

export function DataPulseIcon({ active = false, className = "h-5 w-5" }: AnimIconProps) {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <motion.path
        d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"
        animate={reduced ? undefined : { pathLength: active ? [0.4, 1] : 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <motion.path
        d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"
        animate={reduced ? undefined : { y: active ? [0, -1.5, 0] : 0 }}
        transition={{ duration: 0.4 }}
      />
    </svg>
  );
}

export function LiveChatIcon({ active = false, className = "h-5 w-5" }: AnimIconProps) {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" />
      {[8.5, 12, 15.5].map((cx, i) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy="11.5"
          r="0.9"
          fill="currentColor"
          animate={reduced ? undefined : { y: active ? [0, -2, 0] : [0, -1, 0] }}
          transition={{ duration: active ? 0.55 : 1.8, delay: i * 0.14, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

export function MobileRingIcon({ active = false, className = "h-5 w-5" }: AnimIconProps) {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <line x1="10.5" y1="18" x2="13.5" y2="18" />
      <motion.circle
        cx="16.5"
        cy="6"
        r="2.2"
        fill="var(--heat-100)"
        stroke="none"
        animate={reduced ? undefined : { scale: active ? [1, 1.4, 1] : [1, 1.18, 1] }}
        transition={{ duration: active ? 0.5 : 2, repeat: Infinity }}
      />
    </svg>
  );
}

export function CreditLayersIcon({ active = false, className = "h-5 w-5" }: AnimIconProps) {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d="M12 3 3 8l9 5 9-5-9-5Z" animate={reduced ? undefined : { y: active ? -1.5 : 0 }} transition={{ duration: 0.25 }} />
      <path d="m3 12.5 9 5 9-5" />
      <motion.path d="m3 17 9 5 9-5" animate={reduced ? undefined : { y: active ? 1.5 : 0 }} transition={{ duration: 0.25 }} />
    </svg>
  );
}

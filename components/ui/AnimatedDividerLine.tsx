/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AnimatedDividerLine.tsx):
 * ১. সেকশনের বর্ডার বরাবর চলমান হালকা অ্যানিমেটেড লাইন (motion/react)।
 * ২. কোনো নেটওয়ার্ক কল নেই; reduced-motion চালু থাকলে স্থির থাকে।
 * ============================================================
 */

"use client";

import { motion, useReducedMotion } from "motion/react";

export function AnimatedDividerLine() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] overflow-hidden"
    >
      <motion.div
        className="h-full w-44 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--heat-100) 50%, transparent 100%)",
        }}
        initial={{ x: "-200px" }}
        animate={{ x: ["-200px", "1240px"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

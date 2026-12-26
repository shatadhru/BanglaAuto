/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - hooks/use-mobile.ts):
 * ১. শুধু ব্রাউজার ভিউপোর্ট প্রস্থ (768px) চেক করে; কোনো ডেটা বা
 *    স্টোরেজ অ্যাক্সেস করে না।
 * ============================================================
 */

import * as React from "react";

const MOBILE_BREAKPOINT = 768;

function subscribeMobile(onChange: () => void) {
  const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

export function useIsMobile() {
  return React.useSyncExternalStore(
    subscribeMobile,
    () => window.innerWidth < MOBILE_BREAKPOINT,
    () => false
  );
}

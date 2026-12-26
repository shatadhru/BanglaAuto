/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/utils.ts):
 * ১. এই ফাইলে শুধু নিরাপদ CSS ক্লাস একত্র করার হেল্পার (cn) আছে।
 * ২. কোনো ডেটাবেস কল, নেটওয়ার্ক রিকোয়েস্ট বা অবিশ্বস্ত HTML প্রসেস
 *    করা হয় না। shadcn/ui কম্পোনেন্টগুলো এটি ব্যবহার করে।
 * ============================================================
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// একাধিক Tailwind ক্লাস নিরাপদে একত্র ও ডুপ্লিকেট মুক্ত করে
export function cn(...classList: ClassValue[]) {
  return twMerge(clsx(classList));
}

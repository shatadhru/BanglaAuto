/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/page.tsx):
 * ১. স্ট্যাটিক ল্যান্ডিং পেজ; কোনো ডেটাবেস কল, সিক্রেট বা
 *    ইউজার ইনপুট প্রসেস করা হয় না।
 * ============================================================
 */

import { HomeContent } from "@/components/home/HomeContent";

export default function HomePage() {
  return <HomeContent />;
}

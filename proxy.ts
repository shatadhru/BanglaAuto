/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - proxy.ts):
 * ১. Next.js 16-এ middleware.ts-এর বদলে proxy.ts ব্যবহার করা হয়।
 * ২. প্রতিটি পেজ রিকোয়েস্ট আসার সাথে সাথে রুট-লেভেলে Supabase সেশন যাচাই ও রিফ্রেশ করে।
 * ৩. ইমেজ, স্ট্যাটিক CSS/JS ও ফ্যাভিকন বাদ দিয়ে শুধু আসল পেজ ও রাউটে চালানো হয়েছে,
 *    যাতে সার্ভার অকারণে ধীর না হয়।
 * ৪. জরুরি কথা: Env ফাইল (.env.local) এখনো সেট না থাকলে সেশন রিফ্রেশ স্কিপ করা হয়,
 *    যাতে ডেভেলপমেন্টের শুরুতে হোমপেজ ক্র্যাশ না করে।
 * ============================================================
 */

import { NextResponse, type NextRequest } from "next/server";
import { refreshSupabaseSession } from "@/lib/supabase/session-proxy";

export async function proxy(nextRequest: NextRequest) {
  const hasSupabaseEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
    );

  // Supabase Env সেট না থাকলে আপাতত রিকোয়েস্ট স্বাভাবিকভাবে যেতে দেয়
  if (!hasSupabaseEnv) {
    return NextResponse.next({ request: nextRequest });
  }

  return await refreshSupabaseSession(nextRequest);
}

// কোন কোন পাথে এই proxy চলবে তার নিয়ম
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

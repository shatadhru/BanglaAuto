/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - session-proxy.ts):
 * ১. প্রতিবার পেজ লোড হওয়ার আগে Supabase সেশন টোকেন রিফ্রেশ করে।
 * ২. auth.getUser() দিয়ে সার্ভারে টোকেন যাচাই করে প্রাইভেট রুট
 *    (/dashboard, /settings, /admin) সুরক্ষিত রাখে।
 * ৩. রোল-ভিত্তিক নিয়ন্ত্রণ (RBAC): /admin রুটে শুধু role === "admin"
 *    ইউজারের প্রবেশাধিকার; সাধারণ ইউজার গেলে /access-denied-এ পাঠায়।
 * ৪. সাসপেন্ডেড বা লকড অ্যাকাউন্ট হলে নির্দিষ্ট স্ট্যাটাস পেজে পাঠায়।
 * ============================================================
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getPublicSupabaseEnv } from "./env-config";

const protectedPrefixes = ["/dashboard", "/settings", "/admin"];

export async function refreshSupabaseSession(nextRequest: NextRequest) {
  let responseBox = NextResponse.next({ request: nextRequest });
  const { supabaseUrl, supabaseAnonKey } = getPublicSupabaseEnv();

  const supabaseClient = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return nextRequest.cookies.getAll();
      },
      setAll(authCookieList) {
        authCookieList.forEach(({ name, value }) => {
          nextRequest.cookies.set(name, value);
        });
        responseBox = NextResponse.next({ request: nextRequest });
        authCookieList.forEach(({ name, value, options }) => {
          responseBox.cookies.set(name, value, options);
        });
      },
    },
  });

  const { data } = await supabaseClient.auth.getUser();
  const path = nextRequest.nextUrl.pathname;
  const needsAuth = protectedPrefixes.some((prefix) => path.startsWith(prefix));

  if (needsAuth && !data.user) {
    const loginUrl = new URL("/login", nextRequest.url);
    loginUrl.searchParams.set("next", path);
    return NextResponse.redirect(loginUrl);
  }

  if (needsAuth && data.user) {
    const { data: profile } = await supabaseClient
      .from("profiles")
      .select("role, is_suspended, is_locked")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profile?.is_suspended) {
      return NextResponse.redirect(new URL("/account/suspended", nextRequest.url));
    }
    if (profile?.is_locked) {
      return NextResponse.redirect(new URL("/account/locked", nextRequest.url));
    }
    if (path.startsWith("/admin") && profile?.role !== "admin") {
      return NextResponse.redirect(new URL("/access-denied", nextRequest.url));
    }
  }

  return responseBox;
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/auth/callback/route.ts):
 * ১. Supabase PKCE OAuth ও Magic Link কোড সার্ভারে exchange করে
 *    নিরাপদ HttpOnly কুকিতে সেশন সেভ করে।
 * ২. getSafeRedirectPath() দিয়ে next প্যারামিটার যাচাই করা হয়,
 *    যাতে কেউ অন্য ডোমেইনে Open Redirect ফিশিং করতে না পারে।
 * ৩. কোড ভুল বা মেয়াদোত্তীর্ণ হলে /auth/expired বা /auth/error-এ পাঠায়।
 * ============================================================
 */

import { NextResponse } from "next/server";
import { getSafeRedirectPath } from "@/lib/auth/auth-helpers";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const authCode = searchParams.get("code");
  const safeNext = getSafeRedirectPath(searchParams.get("next"));

  if (authCode) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(authCode);
    if (!error) {
      return NextResponse.redirect(`${origin}${safeNext}`);
    }
    if (error.message.toLowerCase().includes("expired")) {
      return NextResponse.redirect(`${origin}/auth/expired`);
    }
  }

  return NextResponse.redirect(`${origin}/auth/error`);
}

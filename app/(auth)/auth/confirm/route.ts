/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/auth/confirm/route.ts):
 * ১. ইমেইল ভেরিফিকেশন ও পাসওয়ার্ড রিসেট লিংকের token_hash সার্ভারে
 *    Supabase verifyOtp() দিয়ে যাচাই করে।
 * ২. getSafeRedirectPath() দিয়ে Open Redirect প্রতিরোধ করা হয়েছে।
 * ============================================================
 */

import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { getSafeRedirectPath } from "@/lib/auth/auth-helpers";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const otpType = searchParams.get("type") as EmailOtpType | null;
  const safeNext = getSafeRedirectPath(searchParams.get("next"));

  if (tokenHash && otpType) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.verifyOtp({
      type: otpType,
      token_hash: tokenHash,
    });
    if (!error) {
      return NextResponse.redirect(`${origin}${safeNext}`);
    }
    return NextResponse.redirect(`${origin}/auth/expired`);
  }

  return NextResponse.redirect(`${origin}/auth/error`);
}

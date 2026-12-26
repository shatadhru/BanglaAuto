/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/api/auth/passkey/challenge/route.ts):
 * ১. IP-ভিত্তিক রেট-লিমিট (মিনিটে সর্বোচ্চ ১০ রিকোয়েস্ট) চালু আছে।
 * ২. WebAuthn চ্যালেঞ্জ শুধু সার্ভারে তৈরি হয় এবং HttpOnly + SameSite=Lax
 *    কুকিতে ৫ মিনিটের জন্য রাখা হয়, যাতে Replay অ্যাটাক না হয়।
 * ============================================================
 */

import { NextResponse } from "next/server";
import { generateSecureChallenge } from "@/lib/security/crypto-utils";
import { checkApiRateLimit, readClientIp } from "@/lib/security/rate-limiter";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(request: Request) {
  const ip = readClientIp(request);
  const limit = checkApiRateLimit(`passkey-challenge:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const challenge = generateSecureChallenge();
  const response = NextResponse.json({
    challenge,
    rpName: "Scalvio AI",
    userId: data.user.id,
    userEmail: data.user.email ?? "",
  });

  response.cookies.set("scalvio_webauthn_challenge", challenge, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 300,
    path: "/",
  });

  return response;
}

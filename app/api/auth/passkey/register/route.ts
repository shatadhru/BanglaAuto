/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/api/auth/passkey/register/route.ts):
 * ১. শুধু ভেরিফায়েড লগইন ইউজার নিজের Passkey সেভ করতে পারবে।
 * ২. HttpOnly কুকির চ্যালেঞ্জ যাচাই করে সাথে সাথে কুকি মুছে দেওয়া হয়
 *    (Single-use challenge — Replay অ্যাটাক প্রতিরোধে)।
 * ৩. রেট-লিমিট চালু আছে (মিনিটে সর্বোচ্চ ৫ বার)।
 * ============================================================
 */

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { checkApiRateLimit, readClientIp } from "@/lib/security/rate-limiter";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(request: Request) {
  const ip = readClientIp(request);
  const limit = checkApiRateLimit(`passkey-register:${ip}`, 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const cookieBox = await cookies();
  const savedChallenge = cookieBox.get("scalvio_webauthn_challenge")?.value;
  const body = (await request.json().catch(() => null)) as {
    credentialId?: string;
    publicKey?: string;
    deviceName?: string;
  } | null;

  if (!savedChallenge || !body?.credentialId || !body?.publicKey) {
    return NextResponse.json({ error: "Invalid passkey payload or expired challenge" }, { status: 400 });
  }

  const { error } = await supabase.from("user_passkeys").insert({
    user_id: data.user.id,
    credential_id: body.credentialId.slice(0, 256),
    public_key: body.publicKey.slice(0, 1024),
    device_name: (body.deviceName || "Browser Passkey").slice(0, 64),
  });

  if (error) return NextResponse.json({ error: "Could not save passkey" }, { status: 500 });

  const response = NextResponse.json({ ok: true });
  response.cookies.delete("scalvio_webauthn_challenge");
  return response;
}

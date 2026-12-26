/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/api/security/audit-log/route.ts):
 * ১. লগইন ও সিকিউরিটি ইভেন্ট শুধু ভেরিফায়েড ইউজারের জন্য লগ করে।
 * ২. ইউজারের আসল IP সরাসরি না রেখে SHA-256 হ্যাশ করে সেভ করা হয়
 *    (প্রাইভেসি সুরক্ষা) এবং ইউজার-এজেন্ট ২০০ অক্ষরে সীমাবদ্ধ।
 * ============================================================
 */

import { NextResponse } from "next/server";
import { hashValueSha256 } from "@/lib/security/crypto-utils";
import { checkApiRateLimit, readClientIp } from "@/lib/security/rate-limiter";
import { createSupabaseAdminClient } from "@/lib/supabase/admin-client";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(request: Request) {
  const ip = readClientIp(request);
  const limit = checkApiRateLimit(`audit-log:${ip}`, 20, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Rate limited" }, { status: 429 });

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json().catch(() => ({}))) as { eventType?: string };
  const safeEvent = (body.eventType || "login_success").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
  const userAgent = (request.headers.get("user-agent") || "Unknown").slice(0, 200);
  const adminDb = createSupabaseAdminClient();

  const { error } = await adminDb.from("login_audit_logs").insert({
    user_id: data.user.id,
    event_type: safeEvent,
    ip_hash: hashValueSha256(ip),
    user_agent: userAgent,
    risk_level: "low",
  });

  if (error) return NextResponse.json({ error: "Failed to record audit log" }, { status: 500 });
  return NextResponse.json({ ok: true });
}

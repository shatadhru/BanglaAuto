/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/api/security/backup-codes/route.ts):
 * ১. শুধু ভেরিফায়েড ইউজারের জন্য ৮টি নতুন ব্যাকআপ কোড তৈরি করে।
 * ২. ডেটাবেসে কখনো প্লেইনটেক্সট কোড রাখা হয় না — শুধু SHA-256 হ্যাশ
 *    সেভ করা হয় (admin-client দিয়ে পুরনো কোড বদলে নতুনগুলো লেখা হয়)।
 * ৩. রেট-লিমিট (মিনিটে সর্বোচ্চ ৩ বার) চালু আছে।
 * ============================================================
 */

import { NextResponse } from "next/server";
import { generateBackupCodeList, hashValueSha256 } from "@/lib/security/crypto-utils";
import { checkApiRateLimit, readClientIp } from "@/lib/security/rate-limiter";
import { createSupabaseAdminClient } from "@/lib/supabase/admin-client";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(request: Request) {
  const ip = readClientIp(request);
  const limit = checkApiRateLimit(`backup-codes:${ip}`, 3, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const plainCodes = generateBackupCodeList(8);
  const adminDb = createSupabaseAdminClient();

  await adminDb.from("backup_codes").delete().eq("user_id", data.user.id);
  const rows = plainCodes.map((code) => ({
    user_id: data.user.id,
    code_hash: hashValueSha256(code),
  }));

  const { error } = await adminDb.from("backup_codes").insert(rows);
  if (error) return NextResponse.json({ error: "Failed to store backup codes" }, { status: 500 });

  return NextResponse.json({ codes: plainCodes });
}

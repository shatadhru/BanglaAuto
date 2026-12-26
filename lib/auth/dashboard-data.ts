/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/auth/dashboard-data.ts):
 * ১. সব কুয়েরি লগইন করা ইউজারের নিজের সেশনে চলে, তাই Supabase RLS
 *    শুধু তার নিজের সারিই ফেরত দেয় (অন্য কারো ডেটা আসে না)।
 * ২. কোনো সিক্রেট কী ব্যবহার হয়নি; ব্যাকআপ কোডের শুধু সংখ্যা পড়া হয়,
 *    হ্যাশ নয়।
 * ============================================================
 */

import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export type RecentLogin = {
  event_type: string;
  deviceLabel: string;
  created_at: string;
};

export type SecuritySnapshot = {
  passkeyCount: number;
  backupCodeCount: number;
  hasMfa: boolean;
  recentLogins: RecentLogin[];
};

export async function getSecuritySnapshot(): Promise<SecuritySnapshot> {
  const supabase = await createSupabaseServerClient();
  const [passkeys, backups, logins, factors] = await Promise.all([
    supabase.from("user_passkeys").select("id", { count: "exact", head: true }),
    supabase.from("backup_codes").select("id", { count: "exact", head: true }).is("used_at", null),
    supabase
      .from("login_audit_logs")
      .select("event_type, user_agent, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.auth.mfa.listFactors(),
  ]);

  return {
    passkeyCount: passkeys.count ?? 0,
    backupCodeCount: backups.count ?? 0,
    hasMfa: Boolean(factors.data?.totp?.some((f) => f.status === "verified")),
    recentLogins: (logins.data ?? []).map((row) => ({
      event_type: row.event_type,
      deviceLabel: describeDevice(row.user_agent ?? ""),
      created_at: row.created_at,
    })),
  };
}

// ইউজার-এজেন্ট থেকে সহজ ডিভাইসের নাম বানায় (যেমন: Chrome · Windows)
export function describeDevice(userAgent: string) {
  const browser = /Edg\//.test(userAgent) ? "Edge" : /Firefox\//.test(userAgent) ? "Firefox" : /Chrome\//.test(userAgent) ? "Chrome" : /Safari\//.test(userAgent) ? "Safari" : "Browser";
  const system = /Windows/.test(userAgent) ? "Windows" : /Android/.test(userAgent) ? "Android" : /iPhone|iPad/.test(userAgent) ? "iOS" : /Mac OS/.test(userAgent) ? "macOS" : /Linux/.test(userAgent) ? "Linux" : "";
  return system ? `${browser} · ${system}` : browser;
}

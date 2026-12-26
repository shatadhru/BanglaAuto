/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/auth/role-guard.ts):
 * ১. সার্ভার-সাইডে Supabase auth.getUser() ও profiles টেবিল থেকে
 *    আসল রোল (user / admin) যাচাই করে — ব্রাউজারের কোনো কুকি বা
 *    প্যারামিটার বিশ্বাস করে না।
 * ২. সাসপেন্ডেড বা লকড অ্যাকাউন্ট হলে সাথে সাথে স্ট্যাটাস ফেরত দেয়।
 * ============================================================
 */

import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export type UserRole = "user" | "admin";

export type AuthUserProfile = {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  creditBalance: number;
  planTier: string;
  isSuspended: boolean;
  isLocked: boolean;
};

export async function getCurrentUserWithRole(): Promise<AuthUserProfile | null> {
  const supabase = await createSupabaseServerClient();
  const { data: authData } = await supabase.auth.getUser();
  if (!authData.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, credit_balance, plan_tier, is_suspended, is_locked")
    .eq("id", authData.user.id)
    .maybeSingle();

  const safeRole: UserRole = profile?.role === "admin" ? "admin" : "user";
  return {
    id: authData.user.id,
    email: authData.user.email ?? "",
    fullName: profile?.full_name || authData.user.user_metadata?.full_name || "Shop Owner",
    role: safeRole,
    creditBalance: profile?.credit_balance ?? 1000,
    planTier: profile?.plan_tier ?? "fast",
    isSuspended: Boolean(profile?.is_suspended),
    isLocked: Boolean(profile?.is_locked),
  };
}

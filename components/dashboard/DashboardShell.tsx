/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - DashboardShell.tsx):
 * ১. সার্ভারে Supabase auth.getUser() দিয়ে আসল লগইন ও profiles টেবিলের
 *    রোল যাচাই করে; ব্রাউজারের কোনো তথ্য বিশ্বাস করে না।
 * ২. লগইন না থাকলে /login, সাসপেন্ড/লক হলে নির্দিষ্ট পেজ, আর
 *    adminOnly পেজে সাধারণ ইউজার গেলে /access-denied-এ পাঠায়।
 * ৩. (proxy.ts-এ আগেই একই যাচাই আছে — এটা দ্বিতীয় নিরাপত্তা স্তর।)
 * ============================================================
 */

import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { getCurrentUserWithRole, type AuthUserProfile } from "@/lib/auth/role-guard";

export async function DashboardShell({
  pathname,
  adminOnly = false,
  children,
}: {
  pathname: string;
  adminOnly?: boolean;
  children: (user: AuthUserProfile) => ReactNode | Promise<ReactNode>;
}) {
  const user = await getCurrentUserWithRole();
  if (!user) redirect("/login");
  if (user.isSuspended) redirect("/account/suspended");
  if (user.isLocked) redirect("/account/locked");
  if (adminOnly && user.role !== "admin") redirect("/access-denied");

  return (
    <AppShell pathname={pathname} role={user.role} user={{ name: user.fullName, email: user.email }}>
      {await children(user)}
    </AppShell>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - components/app-shared.tsx):
 * ১. সাইডবারের মেনু তালিকা; adminOnly গ্রুপ শুধু admin রোলকে দেখানো হয়।
 * ২. মেনু লুকানো শুধু UX — আসল অ্যাক্সেস বাধা সার্ভারে DashboardShell,
 *    proxy.ts ও Supabase RLS দেয়।
 * ৩. এখানে শুধু সেই লিংকই আছে যেগুলো সত্যিই কাজ করে।
 * ============================================================
 */

import type { ReactNode } from "react";
import { FingerprintIcon, LayoutDashboardIcon, ShieldAlertIcon, ShieldCheckIcon } from "lucide-react";

export type SidebarNavItem = { en: string; bn: string; path: string; icon: ReactNode };
export type SidebarNavGroup = { en: string; bn: string; adminOnly?: boolean; items: SidebarNavItem[] };

export const navGroups: SidebarNavGroup[] = [
  {
    en: "Workspace",
    bn: "ওয়ার্কস্পেস",
    items: [{ en: "Overview", bn: "ওভারভিউ", path: "/dashboard", icon: <LayoutDashboardIcon /> }],
  },
  {
    en: "Account Security",
    bn: "অ্যাকাউন্ট সিকিউরিটি",
    items: [
      { en: "Security Settings", bn: "সিকিউরিটি সেটিংস", path: "/settings/security", icon: <ShieldCheckIcon /> },
      { en: "Passkeys", bn: "Passkey", path: "/passkey/setup", icon: <FingerprintIcon /> },
    ],
  },
  {
    en: "Super Admin",
    bn: "সুপার অ্যাডমিন",
    adminOnly: true,
    items: [{ en: "Users", bn: "ইউজার তালিকা", path: "/admin", icon: <ShieldAlertIcon /> }],
  },
];

export const navLinks: SidebarNavItem[] = navGroups.flatMap((group) => group.items);

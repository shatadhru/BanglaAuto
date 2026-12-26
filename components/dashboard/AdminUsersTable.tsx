/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AdminUsersTable.tsx):
 * ১. ডেটা সার্ভারে শুধু admin রোলের জন্য আসে (DashboardShell adminOnly ও
 *    Supabase RLS policy: admins_read_all_profiles)।
 * ২. শুধু পড়ার টেবিল — এখানে থেকে কোনো ডেটা বদলানো যায় না।
 * ============================================================
 */

"use client";

import { PageHeading } from "@/components/dashboard/PageHeading";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { StatusBadge } from "@/components/ui/StatusBadge";

export type AdminUserRow = {
  id: string;
  email: string;
  full_name: string;
  role: string;
  plan_tier: string;
  credit_balance: number;
  is_suspended: boolean;
  is_locked: boolean;
};

export function AdminUsersTable({ rows }: { rows: AdminUserRow[] }) {
  const isEn = useLanguage().language === "en";
  const heads = isEn ? ["User", "Role", "Plan", "Credits", "Status"] : ["ইউজার", "রোল", "প্ল্যান", "ক্রেডিট", "স্ট্যাটাস"];

  return (
    <>
      <PageHeading bn="সব ইউজার" en="All users" subBn={`মোট ${rows.length} জন`} subEn={`${rows.length} accounts`} />
      <div className="overflow-x-auto rounded-[14px] border border-[var(--border-faint)] bg-[var(--surface-card)] shadow-[var(--shadow-card)]">
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead className="border-b border-[var(--border-faint)] text-[13px] text-[var(--ink-64)]">
            <tr>{heads.map((head) => <th key={head} className="px-4 py-3 font-medium">{head}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-faint)]">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3">
                  <span className="block font-medium text-[var(--ink-solid)]">{row.full_name || "—"}</span>
                  <span className="block text-[13px] text-[var(--ink-64)]">{row.email}</span>
                </td>
                <td className="px-4 py-3"><StatusBadge tone={row.role === "admin" ? "heat" : "neutral"}>{row.role}</StatusBadge></td>
                <td className="px-4 py-3 text-[var(--ink-72)]">{row.plan_tier}</td>
                <td className="px-4 py-3 tabular-nums text-[var(--ink-solid)]">{row.credit_balance}</td>
                <td className="px-4 py-3">
                  {row.is_suspended ? <StatusBadge tone="crimson">{isEn ? "Suspended" : "স্থগিত"}</StatusBadge> : row.is_locked ? <StatusBadge tone="honey">{isEn ? "Locked" : "লক"}</StatusBadge> : <StatusBadge tone="forest">{isEn ? "Active" : "সক্রিয়"}</StatusBadge>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

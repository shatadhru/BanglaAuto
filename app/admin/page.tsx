/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/admin/page.tsx):
 * ১. adminOnly: সার্ভারে রোল admin না হলে /access-denied-এ পাঠায়
 *    (proxy.ts-এও একই যাচাই) এবং Supabase RLS শুধু admin-কে সব সারি দেয়।
 * ============================================================
 */

import { Suspense } from "react";
import { AdminUsersTable } from "@/components/dashboard/AdminUsersTable";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardShell pathname="/admin" adminOnly>
        {async () => {
          const supabase = await createSupabaseServerClient();
          const { data } = await supabase
            .from("profiles")
            .select("id, email, full_name, role, plan_tier, credit_balance, is_suspended, is_locked")
            .order("created_at", { ascending: false })
            .limit(100);
          return <AdminUsersTable rows={data ?? []} />;
        }}
      </DashboardShell>
    </Suspense>
  );
}

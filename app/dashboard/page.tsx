/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/dashboard/page.tsx):
 * ১. সার্ভার পেজ: DashboardShell লগইন ও রোল যাচাই করে, ডেটা সার্ভারে
 *    ইউজারের নিজের সেশন দিয়ে আসে (RLS সুরক্ষিত)।
 * ২. Suspense লাগে কারণ cookies() রিকোয়েস্ট-টাইমে পড়া হয়।
 * ============================================================
 */

import { Suspense } from "react";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { getSecuritySnapshot } from "@/lib/auth/dashboard-data";

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardShell pathname="/dashboard">
        {async (user) => <DashboardOverview user={user} snapshot={await getSecuritySnapshot()} />}
      </DashboardShell>
    </Suspense>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - app/settings/security/page.tsx):
 * ১. সার্ভারে DashboardShell লগইন যাচাই করে; কার্ডগুলো Supabase
 *    Auth ও সার্ভার API-র মাধ্যমে নিরাপদে কাজ করে।
 * ============================================================
 */

import { Suspense } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeading } from "@/components/dashboard/PageHeading";
import { BackupCodesCard } from "@/components/security/BackupCodesCard";
import { DevicesAndRecoveryCard } from "@/components/security/DevicesAndRecoveryCard";
import { MfaManagerCard } from "@/components/security/MfaManagerCard";
import { PasswordAndSessionsCard } from "@/components/security/PasswordAndSessionsCard";

export default function SecuritySettingsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardShell pathname="/settings/security">
        {(user) => (
          <>
            <PageHeading
              bn="অ্যাকাউন্ট সিকিউরিটি"
              en="Account security"
              subBn="পাসওয়ার্ড, 2FA, ব্যাকআপ কোড ও Passkey এক জায়গায়।"
              subEn="Password, 2FA, backup codes and passkeys in one place."
            />
            <PasswordAndSessionsCard />
            <MfaManagerCard />
            <BackupCodesCard />
            <DevicesAndRecoveryCard userEmail={user.email} />
          </>
        )}
      </DashboardShell>
    </Suspense>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - components/app-shell.tsx):
 * ১. ড্যাশবোর্ড লেআউট; role ও user সার্ভার (DashboardShell) থেকে আসে।
 * ============================================================
 */

import { AppHeader } from "@/components/app-header";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  pathname,
  role,
  user,
}: {
  children: React.ReactNode;
  pathname: string;
  role: "user" | "admin";
  user: { name: string; email: string };
}) {
  return (
    <SidebarProvider className={cn("[--app-wrapper-max-width:72rem]", "[--app-header-height:3.5rem]")}>
      <AppSidebar pathname={pathname} role={role} />
      <SidebarInset className="bg-[var(--background-lighter)]">
        <AppHeader pathname={pathname} user={user} />
        <div className="mx-auto flex w-full max-w-(--app-wrapper-max-width) flex-1 flex-col gap-6 p-4 md:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

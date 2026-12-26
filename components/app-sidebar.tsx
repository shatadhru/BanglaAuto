/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - components/app-sidebar.tsx):
 * ১. রোল অনুযায়ী মেনু দেখায়; adminOnly গ্রুপ শুধু admin-কে।
 * ২. আসল রোল সার্ভারে DashboardShell থেকে আসে, ক্লায়েন্টে বদলানো যায় না।
 * ============================================================
 */

"use client";

import Link from "next/link";
import { Flame } from "lucide-react";
import { navGroups } from "@/components/app-shared";
import { CustomTrigger } from "@/components/custom-trigger";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

export function AppSidebar({ pathname, role }: { pathname?: string; role: "user" | "admin" }) {
  const { language } = useLanguage();
  const isEn = language === "en";
  const visibleGroups = navGroups.filter((group) => !group.adminOnly || role === "admin");

  return (
    <Sidebar collapsible="offcanvas" variant="sidebar" className="*:data-[slot=sidebar-inner]:bg-sidebar">
      <SidebarHeader className="h-(--app-header-height,3rem) flex-row items-center justify-between">
        <Link href="/" className="flex items-center gap-2 px-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[var(--heat-12)] text-[var(--heat-100)]">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-semibold">Scalvio AI</span>
        </Link>
        <CustomTrigger place="sidebar" />
      </SidebarHeader>
      <SidebarContent>
        {visibleGroups.map((group) => (
          <SidebarGroup key={group.en}>
            <SidebarGroupLabel>{isEn ? group.en : group.bn}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild isActive={item.path === pathname} tooltip={isEn ? item.en : item.bn}>
                    <Link href={item.path}>
                      {item.icon}
                      <span>{isEn ? item.en : item.bn}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="px-3">
        <div className="border-t border-[var(--border-faint)] pt-3 pb-2">
          <ThemeToggle />
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

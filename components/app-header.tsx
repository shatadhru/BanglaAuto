/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - components/app-header.tsx):
 * ১. শুধু ব্রেডক্রাম্ব, ভাষা টগল ও NavUser মেনু দেখায়; কোনো নকল বা
 *    কাজ-না-করা বাটন (Help/Bell) রাখা হয়নি।
 * ============================================================
 */

"use client";

import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { navLinks } from "@/components/app-shared";
import { CustomTrigger } from "@/components/custom-trigger";
import { NavUser } from "@/components/nav-user";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";

export function AppHeader({
  pathname,
  user,
}: {
  pathname?: string;
  user: { name: string; email: string };
}) {
  const { language } = useLanguage();
  const activeItem = navLinks.find((item) => item.path === pathname);

  return (
    <header className="sticky top-0 z-50 flex h-(--app-header-height) w-full shrink-0 items-center justify-between gap-2 bg-background/90 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-3">
        <CustomTrigger place="navbar" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>{activeItem ? (language === "en" ? activeItem.en : activeItem.bn) : ""}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="flex items-center gap-2">
        <LanguageToggle />
        <NavUser name={user.name} email={user.email} />
      </div>
    </header>
  );
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - components/nav-user.tsx):
 * ১. আসল লগইন করা ইউজারের নাম ও ইমেইল দেখায় (সার্ভার থেকে আসা)।
 * ২. Log out বাটন Supabase signOut() চালিয়ে সেশন কুকি মুছে /login-এ
 *    পাঠায়; লোডিংয়ে ButtonLoader দেখায় ও ডাবল ক্লিক আটকায়।
 * ৩. বাইরের কোনো ছবি (যেমন GitHub avatar) লোড করা হয় না।
 * ============================================================
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOutIcon, ShieldCheckIcon } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export function NavUser({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await createSupabaseBrowserClient().auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={isEn ? "Account menu" : "অ্যাকাউন্ট মেনু"} className="rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Avatar className="size-8">
            <AvatarFallback className="bg-[var(--heat-12)] font-semibold text-[var(--heat-ink)]">
              {(name || email).charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="pointer-events-none">
          <span className="block font-medium text-foreground">{name}</span>
          <span className="block truncate text-xs font-normal text-muted-foreground">{email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/settings/security">
            <ShieldCheckIcon />
            {isEn ? "Security Settings" : "সিকিউরিটি সেটিংস"}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={loggingOut}
          onSelect={(event) => {
            event.preventDefault();
            handleLogout();
          }}
        >
          {loggingOut ? <ButtonLoader /> : <LogOutIcon />}
          {isEn ? "Log out" : "লগআউট"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

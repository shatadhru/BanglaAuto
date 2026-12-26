/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - server-client.ts):
 * ১. এই ফাইল শুধু সার্ভারে (Server Component, Route Handler, Server Action) চলবে।
 * ২. ব্রাউজারের কুকি পড়ে Supabase সেশন তৈরি করে, তাই ইউজার নিজে অন্যের আইডি পাঠিয়ে
 *    প্রতারণা (spoofing) করতে পারবে না।
 * ৩. Server Component-এ কুকি সেট করা যায় না বলে try/catch দিয়ে নিরাপদে হ্যান্ডেল করা হয়েছে;
 *    আসল কুকি রিফ্রেশ করার কাজ করবে root proxy.ts ফাইল।
 * ৪. ইউজার যাচাই করতে কখনো getSession() নয়, সবসময় auth.getUser() ব্যবহার করুন।
 * ============================================================
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getPublicSupabaseEnv } from "./env-config";

// প্রতিটি সার্ভার রিকোয়েস্টের জন্য আলাদা Supabase ক্লায়েন্ট বানায়
export async function createSupabaseServerClient() {
  const cookieBox = await cookies();
  const { supabaseUrl, supabaseAnonKey } = getPublicSupabaseEnv();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      // রিকোয়েস্ট থেকে সব কুকি পড়ে দেয়
      getAll() {
        return cookieBox.getAll();
      },
      // নতুন বা রিফ্রেশ হওয়া কুকি রেসপন্সে লেখে
      setAll(authCookieList) {
        try {
          authCookieList.forEach(({ name, value, options }) => {
            cookieBox.set(name, value, options);
          });
        } catch {
          // Server Component থেকে কল হলে কুকি লেখা যায় না — এটা স্বাভাবিক।
          // proxy.ts ফাইল আগে থেকেই সেশন রিফ্রেশ করে রাখবে।
        }
      },
    },
  });
}

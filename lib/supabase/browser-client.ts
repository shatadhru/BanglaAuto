/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - browser-client.ts):
 * ১. এই ক্লায়েন্ট শুধু ব্রাউজার (Client Component)-এর জন্য।
 * ২. এখানে কখনোই Service Role Key ব্যবহার করা হয়নি, শুধু পাবলিক Anon Key আছে।
 *    তাই ডেটা সুরক্ষার আসল দায়িত্ব থাকবে Supabase RLS (Row Level Security)-এর ওপর।
 * ৩. @supabase/ssr এর createBrowserClient ব্যবহারে সেশন কুকি PKCE ফ্লোতে নিরাপদে থাকে।
 * ============================================================
 */

import { createBrowserClient } from "@supabase/ssr";
import { getPublicSupabaseEnv } from "./env-config";

// ব্রাউজারে একবার তৈরি হওয়া ক্লায়েন্ট বারবার ব্যবহার করার জন্য সাধারণ ফাংশন
export function createSupabaseBrowserClient() {
  const { supabaseUrl, supabaseAnonKey } = getPublicSupabaseEnv();

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - admin-client.ts):
 * ১. এটি সবচেয়ে সংবেদনশীল ফাইল — এখানে SUPABASE_SERVICE_ROLE_KEY ব্যবহার হয়,
 *    যা সব RLS (Row Level Security) বাইপাস করতে পারে।
 * ২. ভুল করে কোনো Client Component থেকে ইমপোর্ট হলে ব্রাউজারে সাথে সাথে এরর দিয়ে থামবে।
 * ৩. এই ক্লায়েন্ট শুধু ব্যাকগ্রাউন্ড/অ্যাডমিন সার্ভার কোডে (যেমন বিকাশ অ্যাপ্রুভাল,
 *    ক্রেডিট কাটা, সিস্টেম লগ) ব্যবহার করবেন। সাধারণ ইউজারের ডেটার জন্য নয়।
 * ৪. সেশন পার্সিস্টেন্স বন্ধ রাখা হয়েছে, যাতে এক ইউজারের সেশন অন্য রিকোয়েস্টে না মিশে যায়।
 * ============================================================
 */

import { createClient } from "@supabase/supabase-js";
import { getPublicSupabaseEnv } from "./env-config";

// শুধু সার্ভার-সাইড অ্যাডমিন কাজের জন্য Supabase ক্লায়েন্ট
export function createSupabaseAdminClient() {
  if (typeof window !== "undefined") {
    throw new Error("নিরাপত্তা বাধা: Admin ক্লায়েন্ট ব্রাউজারে চালানো নিষেধ!");
  }

  const { supabaseUrl } = getPublicSupabaseEnv();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY পাওয়া যায়নি। এটি শুধু সার্ভারে .env.local ফাইলে রাখুন।"
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

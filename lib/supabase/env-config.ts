/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - env-config.ts):
 * ১. এই ফাইলে কোনো আসল API Key বা Secret হার্ডকোড করা হয়নি।
 *    সব মান শুধু Environment Variable (.env.local) থেকে পড়া হয়।
 * ২. শুধু পাবলিক কী (NEXT_PUBLIC_*) ব্রাউজারে ব্যবহারের জন্য এক্সপোর্ট করা হয়েছে।
 *    Service Role Key কখনোই এখানে রাখা হয়নি, যাতে ব্রাউজারে ফাঁস (leak) না হয়।
 * ৩. কোনো দরকারি Env মান না থাকলে সাথে সাথে পরিষ্কার এরর ছুড়ে অ্যাপ থামায়,
 *    ফলে ভুল কনফিগারেশন নিয়ে অনিরাপদভাবে অ্যাপ চলবে না।
 * ============================================================
 */

// পাবলিক Supabase URL ও Anon/Publishable Key নিরাপদে রিড করার ফাংশন
export function getPublicSupabaseEnv() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase পাবলিক Env পাওয়া যায়নি। .env.local ফাইলে NEXT_PUBLIC_SUPABASE_URL ও NEXT_PUBLIC_SUPABASE_ANON_KEY সেট করুন।"
    );
  }

  return { supabaseUrl, supabaseAnonKey };
}

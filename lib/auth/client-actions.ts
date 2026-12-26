/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/auth/client-actions.ts):
 * ১. সব অথেনটিকেশন কাজ অফিসিয়াল Supabase Auth API দিয়ে করা হয়;
 *    কোনো পাসওয়ার্ড লোকালি স্টোর বা লগ করা হয় না।
 * ২. OAuth ও Magic Link রিডাইরেক্ট শুধু window.location.origin দিয়ে
 *    তৈরি হয়, যাতে অন্য ডোমেইনে টোকেন না যায়।
 * ৩. signOutAllDevices() এ scope: "global" ব্যবহার করে সব ডিভাইস
 *    থেকে একসাথে সেশন বাতিল করা হয়।
 * ============================================================
 */

"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export async function loginWithEmail(email: string, password: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase.auth.signInWithPassword({ email: email.trim(), password });
}

export async function registerWithEmail(fullName: string, email: string, password: string) {
  const supabase = createSupabaseBrowserClient();
  const origin = window.location.origin;
  return supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: { full_name: fullName.trim() },
      emailRedirectTo: `${origin}/auth/callback?next=/settings/security`,
    },
  });
}

export async function loginWithGoogle(nextPath = "/settings/security") {
  const supabase = createSupabaseBrowserClient();
  const origin = window.location.origin;
  return supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
    },
  });
}

export async function sendMagicLink(email: string) {
  const supabase = createSupabaseBrowserClient();
  const origin = window.location.origin;
  return supabase.auth.signInWithOtp({
    email: email.trim(),
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/settings/security`,
    },
  });
}

export async function verifyEmailOtp(email: string, token: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase.auth.verifyOtp({ email: email.trim(), token: token.trim(), type: "email" });
}

export async function requestPasswordReset(email: string) {
  const supabase = createSupabaseBrowserClient();
  const origin = window.location.origin;
  return supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });
}

export async function updateUserPassword(newPassword: string) {
  const supabase = createSupabaseBrowserClient();
  return supabase.auth.updateUser({ password: newPassword });
}

export async function signOutAllDevices() {
  const supabase = createSupabaseBrowserClient();
  return supabase.auth.signOut({ scope: "global" });
}

/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/auth/auth-helpers.ts):
 * ১. getSafeRedirectPath() শুধু একই সাইটের রিলেটিভ পাথ (/...) গ্রহণ করে,
 *    তাই Open Redirect ফিশিং অ্যাটাক (যেমন ?next=https://evil.com) সম্ভব নয়।
 * ২. mapAuthError() সার্ভারের কাঁচা এরর লুকিয়ে ইউজারকে নিরাপদ বার্তা দেয়।
 * ৩. পাসওয়ার্ড শক্তি (০-৪) শুধু ইউজার গাইডেন্সের জন্য; আসল এনফোর্সমেন্ট
 *    Supabase Auth সার্ভারে হয়।
 * ============================================================
 */

// Open Redirect অ্যাটাক আটকাতে নিরাপদ রিডাইরেক্ট পাথ যাচাই করে
export function getSafeRedirectPath(rawNext: string | null, fallback = "/settings/security") {
  if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
    return fallback;
  }
  return rawNext;
}

// পাসওয়ার্ডের শক্তি ০ থেকে ৪ স্কেলে হিসাব করে
export function getPasswordScore(password: string) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score;
}

// Supabase এরর মেসেজকে সহজ বাংলা বা ইংরেজিতে রূপান্তর করে
export function mapAuthError(rawMessage: string, isEn: boolean) {
  const msg = rawMessage.toLowerCase();
  if (msg.includes("invalid login") || msg.includes("invalid credentials")) {
    return isEn ? "Invalid email or password." : "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।";
  }
  if (msg.includes("already registered") || msg.includes("already exists")) {
    return isEn ? "An account with this email already exists." : "এই ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা আছে।";
  }
  if (msg.includes("rate limit") || msg.includes("too many")) {
    return isEn ? "Too many attempts. Please wait a moment and try again." : "অনেকবার চেষ্টা করা হয়েছে। একটু অপেক্ষা করে আবার চেষ্টা করুন।";
  }
  if (msg.includes("expired") || msg.includes("invalid") && msg.includes("token")) {
    return isEn ? "This code or link has expired. Request a new one." : "এই কোড বা লিংকের মেয়াদ শেষ হয়ে গেছে। নতুন কোড নিন।";
  }
  if (msg.includes("network") || msg.includes("fetch")) {
    return isEn ? "Network error. Check your internet connection." : "ইন্টারনেট সংযোগে সমস্যা হয়েছে। আবার চেষ্টা করুন।";
  }
  return isEn ? "Authentication failed. Please try again." : "লগইন বা যাচাইয়ে সমস্যা হয়েছে। আবার চেষ্টা করুন।";
}

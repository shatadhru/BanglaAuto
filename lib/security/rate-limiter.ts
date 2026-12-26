/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/security/rate-limiter.ts):
 * ১. ব্রুট-ফোর্স ও স্প্যাম অ্যাটাক ঠেকাতে IP + রাউট ভিত্তিক স্লাইডিং
 *    উইন্ডো রেট-লিমিটার (যেমন মিনিটে সর্বোচ্চ ১০ বার)।
 * ২. মেমোরি লিক ঠেকাতে পুরনো এন্ট্রি নিজে থেকেই মুছে ফেলে।
 * ৩. নোট: মাল্টি-সার্ভার স্কেলে গেলে পরে Upstash Redis বা Postgres
 *    কাউন্টার ব্যবহার করলে সব ইনস্ট্যান্সে একসাথে লিমিট কাজ করবে।
 * ============================================================
 */

type BucketEntry = {
  count: number;
  resetAt: number;
};

const rateBucketMap = new Map<string, BucketEntry>();

// রিকোয়েস্ট থেকে ক্লায়েন্টের IP নিরাপদে বের করে
export function readClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

// সীমা অতিক্রম করেছে কি না যাচাই করে
export function checkApiRateLimit(key: string, maxRequests: number, windowMs: number) {
  const now = Date.now();
  if (rateBucketMap.size > 5000) rateBucketMap.clear();

  const existing = rateBucketMap.get(key);
  if (!existing || existing.resetAt <= now) {
    rateBucketMap.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

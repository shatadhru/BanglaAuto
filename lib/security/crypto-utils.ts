/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/security/crypto-utils.ts):
 * ১. Node.js বিল্ট-ইন crypto ব্যবহার করে (০ অতিরিক্ত প্যাকেজ)।
 * ২. ব্যাকআপ কোড, আইপি ও ডিভাইস ফিঙ্গারপ্রিন্ট শুধু SHA-256 হ্যাশ
 *    করে রাখা হয়, যাতে ডেটাবেস লিক হলেও আসল মান বের করা না যায়।
 * ============================================================
 */

import { createHash, randomBytes } from "crypto";

// নিরাপদ SHA-256 হ্যাশ তৈরি করে
export function hashValueSha256(rawText: string) {
  return createHash("sha256").update(rawText).digest("hex");
}

// WebAuthn চ্যালেঞ্জের জন্য ৩২-বাইট র‍্যান্ডম base64url টোকেন বানায়
export function generateSecureChallenge() {
  return randomBytes(32).toString("base64url");
}

// ৮টি একবার ব্যবহারযোগ্য নিরাপদ ব্যাকআপ কোড তৈরি করে (যেমন: A7F2-9K3Q)
export function generateBackupCodeList(count = 8) {
  const codeList: string[] = [];
  for (let i = 0; i < count; i++) {
    const raw = randomBytes(4).toString("hex").toUpperCase();
    codeList.push(`${raw.slice(0, 4)}-${raw.slice(4, 8)}`);
  }
  return codeList;
}

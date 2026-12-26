/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - WorkspaceScenarios.ts):
 * ১. হিরো ওয়ার্কস্পেসের ইন্টারেক্টিভ প্রিভিউর জন্য সম্পূর্ণ স্ট্যাটিক
 *    স্যান্ডবক্সড ডেটা — কোনো আসল AI API বা ডেটাবেস কল হয় না।
 * ============================================================
 */

import type { AppLanguage } from "@/lib/i18n/messages";

export type ScenarioItem = {
  id: string;
  tabLabel: string;
  buyerMessage: string;
  botReply: string;
  matchedItem: string;
  engineStep: string;
  costMetric: string;
  speedMetric: string;
};

const scenariosBn: ScenarioItem[] = [
  {
    id: "catalog",
    tabLabel: "প্রোডাক্ট ও স্টক",
    buyerMessage: "ভাইয়া, সুলতান কটন পাঞ্জাবি L সাইজ স্টকে আছে? দাম কত?",
    botReply:
      "জি, সুলতান কটন পাঞ্জাবি (L ও XL) এখন ১৪ পিস স্টকে আছে। দাম ১,২৫০ টাকা, ঢাকায় ডেলিভারি ৬০ টাকা। অর্ডার কনফার্ম করব?",
    matchedItem: "সুলতান কটন পাঞ্জাবি — ৳১,২৫০ (১৪ পিস স্টকে)",
    engineStep: "আপনার শপের প্রোডাক্ট তালিকা থেকে সঠিক ম্যাচ",
    costMetric: "১ ক্রেডিট",
    speedMetric: "১৮০ ms",
  },
  {
    id: "faq",
    tabLabel: "ফ্রি অটো উত্তর",
    buyerMessage: "আপনাদের ডেলিভারি চার্জ কত আর রিটার্ন পলিসি কী?",
    botReply:
      "ঢাকার ভেতরে ৬০ টাকা (২৪ ঘণ্টায়) ও ঢাকার বাইরে ১২০ টাকা। ডেলিভারিম্যানের সামনে চেক করে ৭ দিনের মধ্যে এক্সচেঞ্জ করতে পারবেন।",
    matchedItem: "সেভ করা ডেলিভারি ও রিটার্ন নিয়ম",
    engineStep: "সাধারণ প্রশ্নের তাৎক্ষণিক ফ্রি উত্তর",
    costMetric: "৳০ (০ ক্রেডিট)",
    speedMetric: "২৪ ms",
  },
  {
    id: "lead",
    tabLabel: "অর্ডার লিড",
    buyerMessage: "L সাইজ ১টা পাঠান — রাহিম, ০১৭১২-XXXXXX, ধানমন্ডি ১৫।",
    botReply:
      "ধন্যবাদ রাহিম ভাই! আপনার অর্ডার লিড (#ORD-409) শপ প্যানেলে যুক্ত হয়েছে। অল্প সময়ের মধ্যে আমাদের টিম কল দিয়ে কনফার্ম করবে।",
    matchedItem: "অর্ডার লিড #ORD-409 — ভেরিফায়েড মোবাইল নম্বর",
    engineStep: "সরাসরি শপ ইনবক্স ও ফোনে নোটিফিকেশন",
    costMetric: "০ বাড়তি ক্রেডিট",
    speedMetric: "৩৮ ms",
  },
];

const scenariosEn: ScenarioItem[] = [
  {
    id: "catalog",
    tabLabel: "Product & Stock",
    buyerMessage: "Do you have Sultan Cotton Panjabi in size L? What is the price?",
    botReply:
      "Yes! Sultan Cotton Panjabi (L & XL) has 14 units in stock at ৳1,250. Dhaka delivery is ৳60. Shall I book one for you?",
    matchedItem: "Sultan Cotton Panjabi — ৳1,250 (14 in stock)",
    engineStep: "Matched straight from your shop catalog",
    costMetric: "1 Credit",
    speedMetric: "180 ms",
  },
  {
    id: "faq",
    tabLabel: "Free Auto Reply",
    buyerMessage: "What is your delivery charge and exchange policy?",
    botReply:
      "Inside Dhaka is ৳60 (24h) and nationwide is ৳120. Inspect on delivery with easy 7-day size exchange.",
    matchedItem: "Saved Delivery & Exchange Policy",
    engineStep: "Instant free reply for common questions",
    costMetric: "৳0 (0 Credits)",
    speedMetric: "24 ms",
  },
  {
    id: "lead",
    tabLabel: "Order Lead",
    buyerMessage: "Send 1 in size L — Rahim, 01712-XXXXXX, Dhanmondi 15.",
    botReply:
      "Got it, Rahim! Order lead #ORD-409 is saved to the shop inbox. Our team will confirm your dispatch shortly.",
    matchedItem: "Order Lead #ORD-409 — Verified Mobile Number",
    engineStep: "Synced instantly to shop inbox & mobile",
    costMetric: "0 Extra Credits",
    speedMetric: "38 ms",
  },
];

export function getWorkspaceScenarios(language: AppLanguage): ScenarioItem[] {
  return language === "en" ? scenariosEn : scenariosBn;
}

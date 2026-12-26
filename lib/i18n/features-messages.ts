/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/i18n/features-messages.ts):
 * ১. শুধু স্ট্যাটিক বাংলা ও ইংরেজি সার্ভিস টেক্সট রাখা হয়েছে;
 *    কোনো ইউজার ইনপুট বা অনিরাপদ HTML স্ট্রিং নেই।
 * ২. টাইপ-লকড স্ট্রাকচারে শুধু "bn" ও "en" ভাষাই অনুমোদিত।
 * ============================================================
 */

import type { AppLanguage } from "@/lib/i18n/messages";

export const featuresMessages = {
  bn: {
    sectionKicker: "আমাদের সার্ভিস",
    sectionTitleStart: "এক প্ল্যাটফর্মে সম্পূর্ণ",
    sectionTitleHighlight: "বাংলা সেলস ও লাইভ চ্যাট",
    sectionSubtitle:
      "ফ্রি লাইভ চ্যাট, আসল প্রোডাক্ট তথ্য দিয়ে AI উত্তর এবং মোবাইল থেকে অর্ডার ম্যানেজমেন্ট — সব এক জায়গায়।",
    realDataTitle: "আসল শপ ডেটা দিয়ে AI চ্যাট",
    realDataDesc:
      "আপনার প্রোডাক্টের তালিকা থেকেই সঠিক দাম ও স্টক খুঁজে উত্তর দেয় — বানানো বা ভুল তথ্য নয়।",
    realDataTag: "সঠিক দাম ও স্টক",
    realDataQuestion: "সুলতান কটন পাঞ্জাবি L সাইজের দাম কত?",
    realDataProduct: "সুলতান কটন পাঞ্জাবি · ৳১,২৫০",
    realDataStock: "স্টকে আছে · ফ্রি অটো উত্তর",
    liveChatTitle: "সম্পূর্ণ ফ্রি লাইভ চ্যাট",
    liveChatDesc:
      "কাস্টমারের সাথে সাথে সাথে লাইভ চ্যাট করুন — কোনো বাড়তি চ্যাট সফটওয়্যার বা মাসিক ফি ছাড়াই।",
    liveChatTag: "৳০ লাইভ চ্যাট",
    liveChatBubble1: "ভাইয়া, ঢাকায় ডেলিভারি কবে পাব?",
    liveChatBubble2: "আগামীকালের মধ্যেই হাতে পাবেন!",
    mobileTitle: "মোবাইল অ্যাপ সাপোর্ট",
    mobileDesc:
      "দোকান বা রাস্তায় থেকেই ফোনে লাইভ চ্যাট, নোটিফিকেশন ও নতুন অর্ডার সাথে সাথে দেখুন।",
    mobileTag: "ফোনেই কন্ট্রোল",
    mobileAlertTitle: "নতুন অর্ডার লিড",
    mobileAlertBody: "রাহিম · ০১৭XX-XXXXXX · ধানমন্ডি",
    scaleTitle: "সহজ ক্রেডিট প্ল্যান, বিকাশ পেমেন্ট ও ১ ক্লিকে সেটআপ",
    scaleDesc:
      "পছন্দমতো AI স্পিড বাছুন, বিকাশে রিনিউ করুন, আর হালকা চ্যাট বক্স বসান যেন সাইট স্লো না হয়।",
    scaleTag: "ক্রেডিট ও বিকাশ",
    chipFast: "ফাস্ট রিপ্লাই (১ ক্রেডিট)",
    chipSmart: "স্মার্ট বাংলা সেলস (২ ক্রেডিট)",
    chipBkash: "সহজ বিকাশ পেমেন্ট",
    chipWidget: "১ লাইনে ওয়েবসাইটে সেটআপ",
  },
  en: {
    sectionKicker: "Our Services",
    sectionTitleStart: "Everything your shop needs for",
    sectionTitleHighlight: "AI Sales & Live Chat",
    sectionSubtitle:
      "Free live chat, AI replies powered by your real product list, and mobile order tracking in one place.",
    realDataTitle: "AI Chat with Real Shop Data",
    realDataDesc:
      "Looks up your actual product list to reply with accurate prices and live stock — never guessed answers.",
    realDataTag: "Real Inventory",
    realDataQuestion: "Price for Sultan Cotton Panjabi size L?",
    realDataProduct: "Sultan Cotton Panjabi · ৳1,250",
    realDataStock: "In Stock · Instant Reply",
    liveChatTitle: "Complete Free Live Chat",
    liveChatDesc:
      "Chat with shoppers in real time with zero extra chat seat fees or third-party tools.",
    liveChatTag: "Free Live Chat",
    liveChatBubble1: "When will Dhaka delivery arrive?",
    liveChatBubble2: "Right at your doorstep tomorrow!",
    mobileTitle: "Mobile App Support",
    mobileDesc:
      "Reply to shoppers and check new incoming orders right from your phone anywhere.",
    mobileTag: "Mobile Ready",
    mobileAlertTitle: "New Order Lead",
    mobileAlertBody: "Rahim · 017XX-XXXXXX · Dhanmondi",
    scaleTitle: "Simple Credit Plans, bKash Billing & 1-Line Setup",
    scaleDesc:
      "Choose your reply tier, renew easily with bKash, and add a fast chat widget to any website.",
    scaleTag: "Credits & bKash",
    chipFast: "Fast Reply (1 Credit)",
    chipSmart: "Smart Bangla Sales (2 Credits)",
    chipBkash: "Easy bKash Renewal",
    chipWidget: "1-Line Website Setup",
  },
};

export type FeaturesCopy = (typeof featuresMessages)["bn"];
export function getFeaturesCopy(language: AppLanguage): FeaturesCopy {
  return featuresMessages[language];
}

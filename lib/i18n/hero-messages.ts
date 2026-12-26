/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/i18n/hero-messages.ts):
 * ১. শুধু স্ট্যাটিক অনুবাদ টেক্সট রাখা হয়েছে; কোনো ইউজার ইনপুট বা
 *    অনিরাপদ HTML স্ট্রিং নেই।
 * ২. টাইপ-নিরাপদ স্ট্রাকচার থাকায় শুধু "bn" ও "en" ভাষাই অনুমোদিত।
 * ============================================================
 */

import type { AppLanguage } from "@/lib/i18n/messages";

export const heroMessages = {
  bn: {
    navIntegrations: "ইন্টিগ্রেশন",
    navFeatures: "ফিচার",
    navPricing: "প্ল্যান ও ক্রেডিট",
    navDesign: "ডিজাইন সিস্টেম",
    navDashboard: "ড্যাশবোর্ড",
    headlineStart: "আপনার অনলাইন শপের সেলস বাড়াতে",
    headlineHighlight: "Scalvio AI",
    missionLead: "আপনার প্রোডাক্ট ও দাম একবার যোগ করুন —",
    missionAccent: "২৪ ঘণ্টা বাংলা রিপ্লাই, ফ্রি লাইভ চ্যাট ও অর্ডার লিড",
    missionEnd: "চলবে অটোমেটিক, মাত্র ৮ মিনিটে সেটআপ করে।",
    stepOne: "Open account",
    stepTwo: "Add data",
    stepThree: "Start",
    ctaPrimary: "ফ্রি শুরু করুন",
    connectLabel: "AI এজেন্ট কানেক্ট",
    copiedLabel: "প্রম্পট কপি হয়েছে",
    copyHint: "যেকোনো এজেন্টে ক্লিক করলেই অটো প্রম্পট কপি হবে",
    peekDomain: "app.scalvio.ai/inbox",
    peekStatus: "রিয়েলটাইম চালু",
    widgetTitle: "Scalvio অ্যাসিস্ট্যান্ট",
    widgetGreeting: "আসসালামু আলাইকুম! প্রোডাক্টের দাম, স্টক বা অর্ডার নিয়ে প্রশ্ন করুন।",
  },
  en: {
    navIntegrations: "Integrations",
    navFeatures: "Features",
    navPricing: "Pricing",
    navDesign: "Design System",
    navDashboard: "Dashboard",
    headlineStart: "Turn every shop chat into sales with",
    headlineHighlight: "Scalvio AI",
    missionLead: "Add your products and prices once —",
    missionAccent: "24/7 Bangla & English AI replies, free live chat, and order leads",
    missionEnd: "run automatically after an 8-minute setup.",
    stepOne: "Open account",
    stepTwo: "Add data",
    stepThree: "Start",
    ctaPrimary: "Start for free",
    connectLabel: "Connect AI Agent",
    copiedLabel: "Prompt copied",
    copyHint: "Click any AI agent to copy its ready prompt",
    peekDomain: "app.scalvio.ai/inbox",
    peekStatus: "Realtime Active",
    widgetTitle: "Scalvio Assistant",
    widgetGreeting: "Hello! Ask about product prices, stock, or place a quick order.",
  },
};

export type HeroCopy = (typeof heroMessages)["bn"];
export function getHeroCopy(language: AppLanguage): HeroCopy {
  return heroMessages[language];
}

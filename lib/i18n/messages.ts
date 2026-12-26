/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/i18n/messages.ts):
 * ১. এখানে শুধু স্ট্যাটিক অনুবাদ টেক্সট রাখা হয়েছে; কোনো ইউজার ইনপুট,
 *    HTML স্ট্রিং বা সিক্রেট কী নেই।
 * ২. টাইপস্ক্রিপ্ট Record<AppLanguage, ...> দিয়ে শুধু অনুমোদিত ভাষা
 *    ("bn" ও "en") সাপোর্ট করা হয় (allow-list সুরক্ষা)।
 * ============================================================
 */

export type AppLanguage = "bn" | "en";

export const languageMessages = {
  bn: {
    brandTag: "MVP সেটআপ",
    designSystemTitle: "Scalvio AI ডিজাইন সিস্টেম",
    designSystemSubtitle:
      "Firecrawl-অনুপ্রাণিত পরিষ্কার Light/Dark ড্যাশবোর্ড সিস্টেম · বাংলা ও ইংরেজি সাপোর্টসহ।",
    homeLink: "হোম",
    homeHeading: "বাংলাদেশি অনলাইন শপের জন্য ক্রেডিট-ভিত্তিক বাংলা AI সেলস চ্যাটবট",
    homeDescription:
      "Supabase সেটআপ, বাংলা/ইংরেজি ভাষা সাপোর্ট এবং সম্পূর্ণ Light/Dark ডিজাইন সিস্টেম প্রস্তুত আছে। সব রঙ, বাটন, কার্ড, ইনপুট ও ক্রেডিট মিটার একসাথে দেখতে ডিজাইন সিস্টেম পেজ খুলে দেখো।",
    openDesignSystem: "ডিজাইন সিস্টেম দেখুন →",
    themeLight: "লাইট মোড",
    themeDark: "ডার্ক মোড",
    switchThemeAria: "লাইট বা ডার্ক থিম পরিবর্তন করুন",
    switchLangAria: "ভাষা পরিবর্তন করুন",
    pageTitle: "Scalvio AI — বাংলা AI সেলস চ্যাটবট প্ল্যাটফর্ম",
  },
  en: {
    brandTag: "MVP Setup",
    designSystemTitle: "Scalvio AI Design System",
    designSystemSubtitle:
      "Firecrawl-inspired Light/Dark dashboard system with Bangla and English support.",
    homeLink: "Home",
    homeHeading: "Credit-based Bangla AI sales chatbot for online shops in Bangladesh",
    homeDescription:
      "Supabase setup, Bangla/English language toggle, and the full Light/Dark design system are ready. Open the design system page to inspect colors, buttons, cards, inputs, and the credit meter.",
    openDesignSystem: "View Design System →",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",
    switchThemeAria: "Switch light or dark theme",
    switchLangAria: "Switch language",
    pageTitle: "Scalvio AI — Bangla AI Sales Chatbot Platform",
  },
};

export type MessageText = (typeof languageMessages)["bn"];

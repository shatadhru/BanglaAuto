/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/i18n/omnichannel-data.ts):
 * ১. সম্পূর্ণ স্ট্যাটিক ইন্টিগ্রেশন মেটাডেটা; কোনো API টোকেন বা
 *    অ্যাকাউন্ট ক্রেডেনশিয়াল এখানে সংরক্ষিত নেই।
 * ২. প্রতিটি প্ল্যাটফর্মের স্ট্যাটাস সত্য ও স্পষ্ট ("Available" বা
 *    "Connectable") — কোনো প্ল্যাটফর্ম ভুয়াভাবে কানেক্টেড দেখানো হয়নি।
 * ============================================================
 */

import type { AppLanguage } from "@/lib/i18n/messages";

export type IntegrationId =
  | "whatsapp"
  | "messenger"
  | "instagram"
  | "telegram"
  | "facebook"
  | "webchat"
  | "openai"
  | "gemini"
  | "ai-assistant";

export type IntegrationStatus = "available" | "connectable";

export type IntegrationNode = {
  id: IntegrationId;
  name: string;
  shortName: string;
  brandColor: string;
  logoPath?: string;
  invertInDark?: boolean;
  side: "left" | "right" | "center";
  // ডেস্কটপ SVG (1000 x 520) কোঅর্ডিনেট ও অ্যানিমেশন টাইমিং
  x: number;
  y: number;
  inboundDur: string;
  outboundDur: string;
  delay: string;
  floatDelay: string;
  status: IntegrationStatus;
  category: { bn: string; en: string };
  statusLabel: { bn: string; en: string };
  authNote: { bn: string; en: string };
  summary: { bn: string; en: string };
  directionNote: { bn: string; en: string };
};

export const OMNICHANNEL_NODES: IntegrationNode[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    shortName: "WhatsApp",
    brandColor: "#25D366",
    logoPath: "/logos/whatsapp.svg",
    side: "left",
    x: 150,
    y: 74,
    inboundDur: "2.8s",
    outboundDur: "3.2s",
    delay: "0s",
    floatDelay: "0s",
    status: "connectable",
    category: { bn: "মেসেজিং চ্যানেল", en: "Messaging Channel" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Meta WhatsApp Cloud API অনুমোদন প্রয়োজন",
      en: "Requires Meta WhatsApp Cloud API authorization",
    },
    summary: {
      bn: "কাস্টমারের হোয়াটসঅ্যাপ মেসেজ সরাসরি Scalvio ইনবক্সে আনুন এবং প্রোডাক্ট দাম, স্টক ও অর্ডার আপডেট অটো রিপ্লাই দিন।",
      en: "Route WhatsApp customer messages into Scalvio and automate catalog price lookups, stock replies, and order capture.",
    },
    directionNote: {
      bn: "দুই-মুখী সিঙ্ক · ক্রেতার মেসেজ ↔ AI ও লাইভ এজেন্ট রিপ্লাই",
      en: "Two-way sync · Inbound buyer chats ↔ AI & live owner replies",
    },
  },
  {
    id: "messenger",
    name: "Facebook Messenger",
    shortName: "Messenger",
    brandColor: "#00B2FF",
    logoPath: "/logos/messenger.svg",
    side: "left",
    x: 98,
    y: 198,
    inboundDur: "3.1s",
    outboundDur: "2.9s",
    delay: "0.4s",
    floatDelay: "0.8s",
    status: "connectable",
    category: { bn: "মেসেজিং চ্যানেল", en: "Messaging Channel" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Facebook Page OAuth অনুমোদন প্রয়োজন",
      en: "Requires Facebook Page OAuth authorization",
    },
    summary: {
      bn: "পেজ ইনবক্সের প্রতিটি বাংলা ও ইংরেজি মেসেজে তাৎক্ষণিক উত্তর দিন এবং ফোন-ঠিকানা নিয়ে অর্ডার লিড সেভ করুন।",
      en: "Reply instantly to every Facebook Page DM in Bangla or English and convert inquiries into structured order leads.",
    },
    directionNote: {
      bn: "দুই-মুখী সিঙ্ক · পেজ DM ↔ অটো রিপ্লাই ও হিউম্যান হ্যান্ডওভার",
      en: "Two-way sync · Page DMs ↔ instant AI reply & owner handover",
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    shortName: "Instagram",
    brandColor: "#E4405F",
    logoPath: "/logos/instagram.svg",
    side: "left",
    x: 98,
    y: 322,
    inboundDur: "2.9s",
    outboundDur: "3.3s",
    delay: "0.9s",
    floatDelay: "1.6s",
    status: "connectable",
    category: { bn: "মেসেজিং চ্যানেল", en: "Messaging Channel" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Instagram Business ও Meta API অনুমোদন প্রয়োজন",
      en: "Requires Instagram Business & Meta API authorization",
    },
    summary: {
      bn: "রিলস, স্টোরি রিপ্লাই এবং ইনস্টাগ্রাম DM এক জায়গায় এনে প্রোডাক্টের দাম ও অর্ডার লিংক সাথে সাথে পাঠান।",
      en: "Bring story replies and Instagram DMs into one queue with instant product pricing and stock confirmation.",
    },
    directionNote: {
      bn: "দুই-মুখী সিঙ্ক · DM ও স্টোরি রিপ্লাই ↔ ক্যাটালগ উত্তর",
      en: "Two-way sync · DMs & story replies ↔ catalog-backed answers",
    },
  },
  {
    id: "telegram",
    name: "Telegram",
    shortName: "Telegram",
    brandColor: "#26A5E4",
    logoPath: "/logos/telegram.svg",
    side: "left",
    x: 150,
    y: 446,
    inboundDur: "3.4s",
    outboundDur: "3.0s",
    delay: "1.2s",
    floatDelay: "2.3s",
    status: "connectable",
    category: { bn: "মেসেজিং চ্যানেল", en: "Messaging Channel" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Telegram Bot Token সংযোগ প্রয়োজন",
      en: "Requires Telegram Bot Token configuration",
    },
    summary: {
      bn: "টেলিগ্রাম বট দিয়ে ক্রেতার প্রশ্ন, সাপোর্ট টিকিট এবং রিয়েলটাইম অর্ডার নোটিফিকেশন দ্রুত পরিচালনা করুন।",
      en: "Handle buyer support chats, instant catalog lookups, and order notifications through your Telegram bot.",
    },
    directionNote: {
      bn: "দুই-মুখী সিঙ্ক · বট ওয়েবহুক ↔ রিয়েলটাইম রিপ্লাই",
      en: "Two-way sync · Bot webhook ↔ realtime workspace replies",
    },
  },
  {
    id: "facebook",
    name: "Facebook",
    shortName: "Facebook",
    brandColor: "#0866FF",
    logoPath: "/logos/facebook.svg",
    side: "right",
    x: 850,
    y: 74,
    inboundDur: "3.0s",
    outboundDur: "3.4s",
    delay: "0.3s",
    floatDelay: "0.5s",
    status: "connectable",
    category: { bn: "সোশ্যাল কমার্স চ্যানেল", en: "Social Commerce Channel" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Meta Page Permissions অনুমোদন প্রয়োজন",
      en: "Requires Meta Page Permissions authorization",
    },
    summary: {
      bn: "পোস্টের \"দাম কত?\" কমেন্ট শনাক্ত করে সাথে সাথে পাবলিক রিপ্লাই ও ইনবক্স ফলো-আপ পাঠানোর জন্য প্রস্তুত।",
      en: "Detect \"Price please?\" post comments and trigger timely comment replies plus private inbox follow-ups.",
    },
    directionNote: {
      bn: "দুই-মুখী সিঙ্ক · পোস্ট কমেন্ট ↔ অটো রিপ্লাই ও লিড ক্যাপচার",
      en: "Two-way sync · Post comments ↔ auto-reply & lead capture",
    },
  },
  {
    id: "webchat",
    name: "Website Live Chat",
    shortName: "Website Chat",
    brandColor: "#FA5D19",
    side: "right",
    x: 902,
    y: 198,
    inboundDur: "2.5s",
    outboundDur: "2.6s",
    delay: "0.7s",
    floatDelay: "1.2s",
    status: "available",
    category: { bn: "বিল্ট-ইন ওয়েব চ্যানেল", en: "Built-in Web Channel" },
    statusLabel: { bn: "ব্যবহারের জন্য প্রস্তুত", en: "Available" },
    authNote: {
      bn: "Scalvio-তে বিল্ট-ইন — ১ লাইন স্ক্রিপ্ট বসালেই চালু",
      en: "Built into Scalvio — active with a 1-line script embed",
    },
    summary: {
      bn: "কোনো থার্ড-পার্টি চ্যাট অ্যাপ ছাড়াই আপনার ওয়েবসাইটে সম্পূর্ণ ফ্রি Supabase Realtime লাইভ চ্যাট ও AI রিপ্লাই চালান।",
      en: "Run completely free Supabase Realtime live chat and AI sales replies directly on your website with one lightweight script.",
    },
    directionNote: {
      bn: "দুই-মুখী সিঙ্ক · ভিজিটর চ্যাট ↔ ফ্রি লাইভ ইনবক্স ও AI",
      en: "Two-way sync · Storefront visitor ↔ free live inbox & AI",
    },
  },
  {
    id: "openai",
    name: "OpenAI",
    shortName: "OpenAI",
    brandColor: "#10A37F",
    logoPath: "/logos/chatgpt.png",
    invertInDark: true,
    side: "right",
    x: 902,
    y: 322,
    inboundDur: "2.7s",
    outboundDur: "2.7s",
    delay: "1.1s",
    floatDelay: "1.9s",
    status: "connectable",
    category: { bn: "AI মডেল ইঞ্জিন", en: "AI Model Engine" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Scalvio ক্রেডিট প্যাক অথবা নিজের OpenAI API Key (BYOK)",
      en: "Uses Scalvio credit packs or your own OpenAI API Key (BYOK)",
    },
    summary: {
      bn: "GPT-4o ও GPT-4.1-mini দিয়ে জটিল কাস্টম অর্ডার, পাইকারি দরদাম এবং প্রাকৃতিক বাংলা সেলস কনভারসেশন পরিচালনা করুন।",
      en: "Power Smart Bangla and Pro Sales tiers with GPT-4o and GPT-4.1-mini for complex custom orders and persuasion.",
    },
    directionNote: {
      bn: "দুই-মুখী ইন্টেলিজেন্স · শপ কনটেক্সট ↔ যাচাইকৃত AI উত্তর",
      en: "Two-way intelligence · Shop context ↔ grounded AI reply",
    },
  },
  {
    id: "gemini",
    name: "Google Gemini",
    shortName: "Google Gemini",
    brandColor: "#4285F4",
    logoPath: "/logos/gemini.png",
    side: "right",
    x: 850,
    y: 446,
    inboundDur: "2.6s",
    outboundDur: "2.8s",
    delay: "1.5s",
    floatDelay: "2.6s",
    status: "connectable",
    category: { bn: "AI মডেল ইঞ্জিন", en: "AI Model Engine" },
    statusLabel: { bn: "কানেক্টযোগ্য", en: "Connectable" },
    authNote: {
      bn: "Scalvio ক্রেডিট প্যাক অথবা নিজের Gemini API Key (BYOK)",
      en: "Uses Scalvio credit packs or your own Gemini API Key (BYOK)",
    },
    summary: {
      bn: "Gemini Flash-Lite ও Flash মডেল দিয়ে সাব-সেকেন্ড গতিতে সাশ্রয়ী ১-ক্রেডিট বাংলা ও ইংরেজি রিপ্লাই দিন।",
      en: "Deliver sub-second, margin-friendly 1-credit Bangla and English replies powered by Gemini Flash-Lite and Flash.",
    },
    directionNote: {
      bn: "দুই-মুখী ইন্টেলিজেন্স · ক্যাটালগ ম্যাচ ↔ ফাস্ট রিপ্লাই",
      en: "Two-way intelligence · Catalog match ↔ ultra-fast reply",
    },
  },
  {
    id: "ai-assistant",
    name: "AI Assistant",
    shortName: "AI Assistant",
    brandColor: "#FA5D19",
    side: "center",
    x: 500,
    y: 260,
    inboundDur: "2.4s",
    outboundDur: "2.4s",
    delay: "0s",
    floatDelay: "0s",
    status: "available",
    category: { bn: "সেন্ট্রাল ইন্টেলিজেন্স লেয়ার", en: "Central Intelligence Layer" },
    statusLabel: { bn: "সক্রিয় কোর", en: "Available" },
    authNote: {
      bn: "Scalvio AI-এর মূল ইঞ্জিন — প্রতিটি অ্যাকাউন্টেই অন্তর্ভুক্ত",
      en: "Core Scalvio intelligence — included with every workspace",
    },
    summary: {
      bn: "সব চ্যানেলের মেসেজ এক জায়গায় রিসিভ করে, আপনার আসল প্রোডাক্ট ক্যাটালগ ও ৳০ FAQ ক্যাশ মিলিয়ে উত্তর দেয় এবং প্রয়োজনে শপ ওনারকে হ্যান্ডওভার করে।",
      en: "Receives every channel into one unified workspace, grounds replies in your real catalog and ৳0 FAQ cache, and hands over to you on demand.",
    },
    directionNote: {
      bn: "সেন্ট্রাল রাউটার · সব চ্যানেল ↔ ক্যাটালগ, FAQ ক্যাশ ও AI মডেল",
      en: "Central router · All channels ↔ catalog, FAQ cache & AI engines",
    },
  },
];

export const omnichannelCopy = {
  bn: {
    eyebrow: "ইউনিফাইড মেসেজিং ইকোসিস্টেম",
    headlineStart: "সব চ্যানেলের কাস্টমার মেসেজ",
    headlineHighlight: "একটাই স্মার্ট AI ইনবক্সে",
    subtitle:
      "WhatsApp, Messenger, Instagram, Telegram, Facebook ও Website Live Chat — সব মেসেজ সরাসরি Scalvio AI অ্যাসিস্ট্যান্টে যুক্ত হয়ে OpenAI ও Gemini দিয়ে দ্রুত উত্তর দেয়।",
    hubTitle: "Scalvio AI",
    hubSubtitle: "AI Assistant",
    hubLiveLabel: "দুই-মুখী সিঙ্ক",
    legendInbound: "কাস্টমার মেসেজ (ইনবাউন্ড)",
    legendOutbound: "AI ও শপ রিপ্লাই (আউটবাউন্ড)",
    selectHint: "যেকোনো প্ল্যাটফর্মে ক্লিক করে বিস্তারিত ও অনুমোদনের তথ্য দেখুন",
    ctaPrimary: "ফ্রি অ্যাকাউন্ট খুলুন",
    ctaSecondary: "সক্ষমতা দেখুন",
    leftGroupLabel: "মেসেজিং চ্যানেল",
    rightGroupLabel: "ওয়েব ও AI ইঞ্জিন",
  },
  en: {
    eyebrow: "Unified Messaging Ecosystem",
    headlineStart: "Every customer conversation in",
    headlineHighlight: "one AI workspace",
    subtitle:
      "Connect WhatsApp, Messenger, Instagram, Telegram, Facebook, and Website Live Chat into Scalvio's central AI Assistant powered by OpenAI and Google Gemini.",
    hubTitle: "Scalvio AI",
    hubSubtitle: "AI Assistant",
    hubLiveLabel: "Two-way sync",
    legendInbound: "Customer message (inbound)",
    legendOutbound: "AI & owner reply (outbound)",
    selectHint: "Click any integration node to inspect capabilities and authorization status",
    ctaPrimary: "Get started free",
    ctaSecondary: "Explore features",
    leftGroupLabel: "Messaging Channels",
    rightGroupLabel: "Web & AI Engines",
  },
};

export function getOmnichannelCopy(language: AppLanguage) {
  return omnichannelCopy[language];
}

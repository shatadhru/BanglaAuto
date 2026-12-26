/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AiAgentData.ts):
 * ১. লোগোগুলো প্রজেক্টের নিজস্ব public/logos/ ফোল্ডার থেকে লোড হয়
 *    (আসল কোম্পানির অফিসিয়াল আইকন ইমেজ) — রানটাইমে কোনো বাহ্যিক
 *    URL বা CDN কল হয় না।
 * ২. ক্লিপবোর্ডে কপি করার জন্য শুধু স্ট্যাটিক ডেমো প্রম্পট আছে;
 *    কোনো আসল API Key, টোকেন বা ইউজার ডেটা নেই।
 * ৩. লোগো ও নাম তাদের মালিক কোম্পানির ট্রেডমার্ক; এখানে শুধু
 *    সংযোগের নাম বোঝাতে ব্যবহার করা হয়েছে।
 * ============================================================
 */

export type AiAgent = {
  id: string;
  name: string;
  tag: string;
  logo: string;
  promptBn: string;
  promptEn: string;
};

export const aiAgentList: AiAgent[] = [
  {
    id: "claude",
    name: "Claude",
    tag: "Anthropic",
    logo: "/logos/claude.png",
    promptBn:
      "আমার দোকানের প্রোডাক্টের তালিকা থেকে Scalvio AI বাংলা সেলস চ্যাটবট সেটআপ করো।",
    promptEn:
      "Set up a Scalvio AI Bangla sales chatbot from my shop's product list.",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    tag: "OpenAI",
    logo: "/logos/chatgpt.png",
    promptBn:
      "Scalvio AI-তে আমার শপের দাম ও সাধারণ প্রশ্নের ফ্রি উত্তর দিয়ে ফাস্ট সেলস চ্যাটবট সাজিয়ে দাও।",
    promptEn:
      "Set up a fast Scalvio AI sales chatbot using my shop prices and free instant FAQ replies.",
  },
  {
    id: "gemini",
    name: "Gemini",
    tag: "Google",
    logo: "/logos/gemini.png",
    promptBn:
      "বাংলা ও বাংলিশ কাস্টমার প্রশ্নের উত্তর দিয়ে Scalvio AI-তে ০১XXXXXXXXX অর্ডার লিড সংগ্রহ করো।",
    promptEn:
      "Handle Bangla and Banglish shopper chats and capture verified order leads in Scalvio AI.",
  },
  {
    id: "cursor",
    name: "Cursor",
    tag: "Code editor",
    logo: "/logos/cursor.png",
    promptBn:
      'Next.js সাইটে Scalvio AI চ্যাট উইজেট (<script src="https://scalvio.ai/widget.js" defer></script>) যুক্ত করো।',
    promptEn:
      'Add the Scalvio AI widget (<script src="https://scalvio.ai/widget.js" defer></script>) to my Next.js app.',
  },
];

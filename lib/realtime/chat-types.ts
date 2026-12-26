/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/realtime/chat-types.ts):
 * ১. প্রতিটি মেসেজের সর্বোচ্চ দৈর্ঘ্য (১০০০ অক্ষর) সীমাবদ্ধ করা হয়েছে,
 *    যাতে বড় পে-লোড পাঠিয়ে কেউ চ্যাট স্লো বা ফ্রি কোটা শেষ না করতে পারে।
 * ২. senderRole শুধু allow-list ("customer" | "bot" | "admin") থেকে নেওয়া হয়।
 * ৩. চ্যানেল নাম শুধু নিরাপদ অক্ষর, সংখ্যা, ড্যাশ ও আন্ডারস্কোর রাখে,
 *    যাতে এক শপের চ্যাট অন্য শপের চ্যানেলে না মিশে যায়।
 * ============================================================
 */

export type ChatSenderRole = "customer" | "bot" | "admin";

export type LiveChatMessage = {
  id: string;
  text: string;
  senderRole: ChatSenderRole;
  senderName: string;
  sentAt: string;
};

export type TypingSignal = {
  senderRole: ChatSenderRole;
  isTyping: boolean;
};

export const maxChatMessageLength = 1000;

// চ্যানেলের নামের জন্য নিরাপদ আইডি পরিষ্কার করে
function cleanChannelPart(rawPart: string) {
  return rawPart.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
}

// প্রতিটি শপ ও চ্যাটরুমের জন্য আলাদা Realtime চ্যানেল নাম বানায়
export function buildShopChatChannelName(shopId: string, roomId: string) {
  const safeShopId = cleanChannelPart(shopId) || "demo";
  const safeRoomId = cleanChannelPart(roomId) || "general";
  return `shop:${safeShopId}:chat:${safeRoomId}`;
}

// ব্রডকাস্টে আসা বা পাঠানোর আগে মেসেজ নিরাপদ কি না যাচাই করে
export function cleanChatText(rawText: string) {
  const trimmedText = rawText.trim();
  if (!trimmedText) {
    return null;
  }
  return trimmedText.slice(0, maxChatMessageLength);
}

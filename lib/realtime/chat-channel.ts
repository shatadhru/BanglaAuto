/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/realtime/chat-channel.ts):
 * ১. Supabase Env সেট আছে কি না আগে চেক করে, যাতে ভুল কনফিগারেশনে
 *    অ্যাপ ক্র্যাশ না করে।
 * ২. ব্রডকাস্ট ইভেন্টে আসা প্রতিটি মেসেজ cleanChatText() দিয়ে দৈর্ঘ্য
 *    ও ফাঁকা টেক্সট যাচাই করা হয় (স্প্যাম ও বড় পে-লোড প্রতিরোধে)।
 * ৩. এখনো প্রাইভেট চ্যানেল (`private: true`) ও Realtime RLS পলিসি
 *    যোগ করা হয়নি — আসল কাস্টমার চ্যাটে এগুলো বসাতে হবে।
 * ============================================================
 */

import { createSupabaseBrowserClient } from "@/lib/supabase/browser-client";
import {
  buildShopChatChannelName,
  cleanChatText,
  type ChatSenderRole,
  type LiveChatMessage,
  type TypingSignal,
} from "@/lib/realtime/chat-types";

export const chatMessageEvent = "chat-message";
export const chatTypingEvent = "chat-typing";

export type ActiveChatChannel = ReturnType<
  ReturnType<typeof createSupabaseBrowserClient>["channel"]
>;

// ব্রাউজারে পাবলিক Supabase Env আছে কি না যাচাই করে
export function hasPublicSupabaseEnv() {
  return (
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
    )
  );
}

type SubscribeOptions = {
  shopId: string;
  roomId: string;
  senderRole: ChatSenderRole;
  onMessage: (message: LiveChatMessage) => void;
  onTyping: (isTyping: boolean) => void;
  onStatusChange: (connected: boolean) => void;
};

// শপ ও রুম অনুযায়ী Supabase Realtime Broadcast চ্যানেল সাবস্ক্রাইব করে
export function openChatChannel(options: SubscribeOptions) {
  const supabaseClient = createSupabaseBrowserClient();
  const channelName = buildShopChatChannelName(options.shopId, options.roomId);
  const chatChannel = supabaseClient.channel(channelName);

  chatChannel
    .on("broadcast", { event: chatMessageEvent }, ({ payload }) => {
      const incoming = payload as LiveChatMessage;
      const safeText = incoming?.text ? cleanChatText(incoming.text) : null;
      if (safeText) {
        options.onMessage({ ...incoming, text: safeText });
      }
    })
    .on("broadcast", { event: chatTypingEvent }, ({ payload }) => {
      const signal = payload as TypingSignal;
      if (signal && signal.senderRole !== options.senderRole) {
        options.onTyping(Boolean(signal.isTyping));
      }
    })
    .subscribe((status) => {
      options.onStatusChange(status === "SUBSCRIBED");
    });

  return {
    chatChannel,
    closeChannel: () => supabaseClient.removeChannel(chatChannel),
  };
}

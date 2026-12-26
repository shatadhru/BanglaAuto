/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - hooks/useRealtimeChat.ts):
 * ১. Supabase Free টিয়ারের জন্য DB পোলিংয়ের বদলে Realtime Broadcast
 *    ব্যবহার করা হয়েছে (দ্রুত ও কম রিসোর্স)।
 * ২. মেসেজ পাঠানোর আগে cleanChatText() দিয়ে দৈর্ঘ্য যাচাই করা হয়।
 * ৩. কম্পোনেন্ট বন্ধ হলে closeChannel() দিয়ে কানেকশন পরিষ্কার হয়,
 *    যাতে ফ্রি টিয়ারের ২০০ concurrent connection নষ্ট না হয়।
 * ============================================================
 */

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  chatMessageEvent,
  chatTypingEvent,
  hasPublicSupabaseEnv,
  openChatChannel,
  type ActiveChatChannel,
} from "@/lib/realtime/chat-channel";
import {
  cleanChatText,
  type ChatSenderRole,
  type LiveChatMessage,
  type TypingSignal,
} from "@/lib/realtime/chat-types";

type UseRealtimeChatOptions = {
  shopId: string;
  roomId: string;
  senderName: string;
  senderRole: ChatSenderRole;
};

export function useRealtimeChat({ shopId, roomId, senderName, senderRole }: UseRealtimeChatOptions) {
  const [messageList, setMessageList] = useState<LiveChatMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isOtherTyping, setIsOtherTyping] = useState(false);
  const channelRef = useRef<ActiveChatChannel | null>(null);

  useEffect(() => {
    if (!hasPublicSupabaseEnv()) return;

    const { chatChannel, closeChannel } = openChatChannel({
      shopId,
      roomId,
      senderRole,
      onMessage: (message) => setMessageList((oldList) => [...oldList, message]),
      onTyping: (typing) => setIsOtherTyping(typing),
      onStatusChange: (connected) => setIsConnected(connected),
    });

    channelRef.current = chatChannel;
    return () => {
      closeChannel();
      channelRef.current = null;
      setIsConnected(false);
    };
  }, [shopId, roomId, senderRole]);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const safeText = cleanChatText(rawText);
      const chatChannel = channelRef.current;
      if (!safeText || !chatChannel || !isConnected) return false;

      const newMessage: LiveChatMessage = {
        id: crypto.randomUUID(),
        text: safeText,
        senderRole,
        senderName,
        sentAt: new Date().toISOString(),
      };

      setMessageList((oldList) => [...oldList, newMessage]);
      await chatChannel.send({
        type: "broadcast",
        event: chatMessageEvent,
        payload: newMessage,
      });
      return true;
    },
    [isConnected, senderName, senderRole]
  );

  const sendTypingStatus = useCallback(
    async (isTyping: boolean) => {
      const chatChannel = channelRef.current;
      if (!chatChannel || !isConnected) return;
      const signal: TypingSignal = { senderRole, isTyping };
      await chatChannel.send({ type: "broadcast", event: chatTypingEvent, payload: signal });
    },
    [isConnected, senderRole]
  );

  return { messageList, isConnected, isOtherTyping, sendMessage, sendTypingStatus };
}

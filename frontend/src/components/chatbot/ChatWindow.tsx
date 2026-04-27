"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import { ChatMessage, Message } from "./ChatMessage";
import { ChatInput } from "./ChatInput";

interface ChatWindowProps {
  messages: Message[];
  onSend: (text: string) => void;
  isTyping: boolean;
}

export function ChatWindow({ messages, onSend, isTyping }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.97 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="mb-4 flex w-80 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl sm:w-96"
      style={{ maxHeight: "min(520px, calc(100vh - 120px))" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 bg-primary px-4 py-3.5">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent/20">
          <Bot size={18} className="text-accent" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white leading-tight">SDV Assistant</p>
          <p className="text-xs text-white/60">Gifting &amp; Uniforms Expert</p>
        </div>
        <span className="ml-auto flex h-2 w-2 rounded-full bg-green-400 shadow-[0_0_6px_theme(colors.green.400)]" />
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-sm border border-border bg-surface px-4 py-2.5"
          >
            {[0, 0.15, 0.3].map((delay, i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-text-muted"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, delay }}
              />
            ))}
          </motion.div>
        )}
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={onSend} disabled={isTyping} />
    </motion.div>
  );
}

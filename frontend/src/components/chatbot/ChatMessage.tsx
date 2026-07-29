"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line",
          isUser
            ? "bg-accent text-accent-foreground rounded-br-sm"
            : "bg-surface text-text-primary rounded-bl-sm border border-border"
        )}
      >
        {message.text}
      </div>
    </motion.div>
  );
}

"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { ChatFAB } from "./ChatFAB";
import { ChatWindow } from "./ChatWindow";
import { Message } from "./ChatMessage";
import { getBotResponse } from "@/lib/chatbotLogic";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "bot",
  text: "Hi there! 👋 I'm the SDV Group virtual assistant. I can help you with information about our Corporate Gifting, Uniforms, printing services, and more. What would you like to know?",
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = useCallback((text: string) => {
    const userMsg: Message = { id: Date.now().toString(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botText = getBotResponse(text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: botText,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  }, []);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      aria-label="Chat widget"
    >
      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            messages={messages}
            onSend={handleSend}
            isTyping={isTyping}
          />
        )}
      </AnimatePresence>
      <ChatFAB isOpen={isOpen} onClick={() => setIsOpen((v) => !v)} />
    </div>
  );
}

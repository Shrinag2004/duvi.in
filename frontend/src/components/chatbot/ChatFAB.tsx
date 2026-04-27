"use client";

import { motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

interface ChatFABProps {
  isOpen: boolean;
  onClick: () => void;
}

export function ChatFAB({ isOpen, onClick }: ChatFABProps) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={isOpen ? "Close chat" : "Open chat with SDV Group assistant"}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {!isOpen && (
        <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
      )}
      <motion.span
        key={isOpen ? "close" : "open"}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.18 }}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.span>
    </motion.button>
  );
}

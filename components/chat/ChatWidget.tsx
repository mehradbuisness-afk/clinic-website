"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState, useRef, useEffect, useCallback, type FormEvent } from "react";
import { useChat } from "@/context/ChatContext";
import { clinicConfig } from "@/clinic.config";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
  appointmentSaved?: boolean;
  appointmentRescheduled?: boolean;
  appointmentCancelled?: boolean;
}

const STORAGE_KEY = "lumiere_chat";

// ─── Typing indicator ─────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div className="flex items-end gap-2.5 px-4">
      <Avatar />
      <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm bg-[#141220] border border-white/[0.07]">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block w-1.5 h-1.5 rounded-full bg-white/30"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.16, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Shared avatar ────────────────────────────────────────────────────────────

function Avatar() {
  return (
    <div className="w-7 h-7 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
      <span className="text-[#C9A96E] text-[0.5rem] font-semibold select-none">L</span>
    </div>
  );
}

// ─── Message bubble ───────────────────────────────────────────────────────────

const bubbleIn: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.97 },
  show:   { opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: "easeOut" } },
};

function Bubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <motion.div
      variants={bubbleIn}
      initial="hidden"
      animate="show"
      className={`flex items-end gap-2 px-4 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {!isUser && <Avatar />}
      <div
        className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-[#C9A96E] text-[#0B0B14] font-medium rounded-br-sm"
            : msg.isError
            ? "bg-red-950/50 text-red-300 border border-red-800/30 rounded-bl-sm"
            : msg.appointmentSaved
            ? "bg-[#0f2018] border border-emerald-800/40 text-emerald-300/90 rounded-bl-sm"
            : msg.appointmentRescheduled
            ? "bg-[#0d1a2e] border border-blue-800/40 text-blue-300/90 rounded-bl-sm"
            : msg.appointmentCancelled
            ? "bg-[#1e0f0f] border border-red-800/30 text-red-300/90 rounded-bl-sm"
            : "bg-[#141220] text-white/80 border border-white/[0.07] rounded-bl-sm"
        }`}
      >
        {msg.appointmentSaved && (
          <div className="flex items-center gap-1.5 mb-2 text-emerald-400 text-[0.65rem] uppercase tracking-widest font-medium">
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M10 3L5 9 2 6" />
            </svg>
            Appointment Booked
          </div>
        )}
        {msg.appointmentRescheduled && (
          <div className="flex items-center gap-1.5 mb-2 text-blue-400 text-[0.65rem] uppercase tracking-widest font-medium">
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M1 6a5 5 0 1 0 10 0A5 5 0 0 0 1 6M6 4v2l1.5 1.5" />
            </svg>
            Appointment Rescheduled
          </div>
        )}
        {msg.appointmentCancelled && (
          <div className="flex items-center gap-1.5 mb-2 text-red-400 text-[0.65rem] uppercase tracking-widest font-medium">
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M2 2l8 8M10 2L2 10" />
            </svg>
            Appointment Cancelled
          </div>
        )}
        {msg.content.split("\n").map((line, i, arr) => (
          <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Panel spring animation ───────────────────────────────────────────────────

const panelSpring: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 14 },
  show:   { opacity: 1, scale: 1,    y: 0,  transition: { type: "spring", stiffness: 380, damping: 28 } },
  exit:   { opacity: 0, scale: 0.94, y: 14, transition: { duration: 0.18, ease: "easeIn" } },
};

// ─── Welcome message ──────────────────────────────────────────────────────────

const WELCOME_ID = "welcome";
const welcome: Message = {
  id: WELCOME_ID,
  role: "assistant",
  content: `Welcome to ${clinicConfig.name}. I'm here to answer questions about our treatments or help you book an appointment. How can I assist you today?`,
};

// ─── Chat panel ───────────────────────────────────────────────────────────────

function ChatPanel() {
  const { close } = useChat();

  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Message[];
        if (parsed.length > 0) return parsed;
      }
    } catch { /* sessionStorage unavailable */ }
    return [welcome];
  });

  const [input, setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef             = useRef<HTMLDivElement>(null);
  const inputRef              = useRef<HTMLInputElement>(null);

  // Persist conversation across widget open/close (clears on page refresh)
  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch { /* ignore */ }
  }, [messages]);

  // Scroll to bottom whenever messages or loading state changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when panel opens
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, []);

  const send = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Build history excluding the local welcome message
      const history = [...messages, userMsg]
        .filter((m) => m.id !== WELCOME_ID)
        .map((m) => ({ role: m.role, content: m.content }));

      const res  = await fetch("/api/chat", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ messages: history }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);

      setMessages((prev) => [
        ...prev,
        {
          id:                    crypto.randomUUID(),
          role:                  "assistant",
          content:               data.text,
          appointmentSaved:      data.appointmentSaved      ?? false,
          appointmentRescheduled: data.appointmentRescheduled ?? false,
          appointmentCancelled:  data.appointmentCancelled  ?? false,
        },
      ]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `Sorry, something went wrong (${msg}). Please try again or contact us directly.`,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, messages, loading]);

  const canSend = input.trim().length > 0 && !loading;

  return (
    <motion.div
      variants={panelSpring}
      initial="hidden"
      animate="show"
      exit="exit"
      role="dialog"
      aria-label="Chat with our assistant"
      className="flex flex-col w-[90vw] sm:w-[380px] rounded-2xl overflow-hidden bg-[#0D0C1A] shadow-[0_32px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(201,169,110,0.14)]"
      style={{ height: "min(560px, 80vh)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/25 flex items-center justify-center">
            <span className="font-display text-[#C9A96E] text-sm font-medium select-none">L</span>
          </div>
          <div>
            <p className="text-white text-sm font-medium leading-none mb-1">{clinicConfig.name}</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-white/30 text-[0.6rem] uppercase tracking-widest">Online</span>
            </div>
          </div>
        </div>
        <button
          onClick={close}
          aria-label="Close chat"
          className="w-7 h-7 rounded-full flex items-center justify-center text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
            <path d="M1 1l12 12M13 1L1 13" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.map((m) => <Bubble key={m.id} msg={m} />)}
        {loading && <TypingDots />}
        <div ref={bottomRef} />
      </div>

      {/* Divider */}
      <div className="h-px bg-white/[0.05] flex-shrink-0" />

      {/* Input */}
      <form onSubmit={send} className="flex items-center gap-2 px-4 py-3 flex-shrink-0">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message…"
          disabled={loading}
          autoComplete="off"
          className="flex-1 bg-[#161424] border border-white/[0.07] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/20 outline-none focus:border-[#C9A96E]/40 focus:ring-1 focus:ring-[#C9A96E]/20 transition-all disabled:opacity-50"
        />
        <motion.button
          type="submit"
          disabled={!canSend}
          whileHover={canSend ? { scale: 1.06 } : {}}
          whileTap={canSend  ? { scale: 0.93 } : {}}
          aria-label="Send message"
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200"
          style={{
            background: canSend ? "#C9A96E" : "rgba(255,255,255,0.04)",
            color:      canSend ? "#0B0B14" : "rgba(255,255,255,0.18)",
          }}
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M13 8H3M9 4l4 4-4 4" />
          </svg>
        </motion.button>
      </form>
    </motion.div>
  );
}

// ─── Floating button ──────────────────────────────────────────────────────────

function FloatingButton() {
  const { isOpen, toggle } = useChat();
  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      aria-label={isOpen ? "Close chat" : "Open chat"}
      className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
      style={{ background: "#C9A96E" }}
    >
      {/* Pulse rings — only when closed */}
      {!isOpen && (
        <>
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-[#C9A96E]/50"
            animate={{ scale: [1, 1.65], opacity: [0.5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            aria-hidden
          />
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-[#C9A96E]/25"
            animate={{ scale: [1, 1.95], opacity: [0.3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.65 }}
            aria-hidden
          />
        </>
      )}

      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.svg key="close"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="w-5 h-5 text-[#0B0B14]" viewBox="0 0 20 20"
            fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden
          >
            <path d="M4 4l12 12M16 4L4 16" />
          </motion.svg>
        ) : (
          <motion.svg key="chat"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="w-5 h-5 text-[#0B0B14]" viewBox="0 0 20 20"
            fill="currentColor" aria-hidden
          >
            <path fillRule="evenodd" clipRule="evenodd"
              d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6l-4 4V5z" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

// ─── Widget root ──────────────────────────────────────────────────────────────

export default function ChatWidget() {
  const { isOpen } = useChat();
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && <ChatPanel key="panel" />}
      </AnimatePresence>
      <FloatingButton />
    </div>
  );
}

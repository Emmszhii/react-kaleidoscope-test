import { useState, useRef, useEffect } from "react";
import {
  FiMessageCircle,
  FiX,
  FiSend,
  FiSmile,
  FiPaperclip,
  FiMoreVertical,
  FiMinimize2,
} from "react-icons/fi";
import { RiRobot2Line } from "react-icons/ri";

// ── Mock conversation seed ────────────────────────────────────────────────────
const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: "bot",
    text: "Hi there! 👋 I'm Kaleidoscope Assistant. How can I help you today?",
    time: "Just now",
  },
];

// ── Typing dots animation ─────────────────────────────────────────────────────
const TypingIndicator = () => (
  <div className="flex items-end gap-2 max-w-[80%]">
    <div className="size-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 shadow-sm">
      <RiRobot2Line size={14} className="text-white" />
    </div>
    <div className="bg-slate-100 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
      <span className="size-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0ms]" />
      <span className="size-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:150ms]" />
      <span className="size-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:300ms]" />
    </div>
  </div>
);

// ── Quick-reply chip ──────────────────────────────────────────────────────────
const QuickReply = ({ text, onClick }) => (
  <button
    onClick={() => onClick(text)}
    className="px-3 py-1.5 text-xs font-medium rounded-full border border-primary/20 text-primary bg-primary/5 hover:bg-primary/10 hover:border-primary/40 transition-all duration-200 whitespace-nowrap"
  >
    {text}
  </button>
);

// ── Single message bubble ─────────────────────────────────────────────────────
const MessageBubble = ({ message }) => {
  const isBot = message.sender === "bot";

  return (
    <div
      className={`flex items-end gap-2 max-w-[85%] animate-fadeIn ${
        isBot ? "self-start" : "self-end flex-row-reverse"
      }`}
    >
      {isBot && (
        <div className="size-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 shadow-sm">
          <RiRobot2Line size={14} className="text-white" />
        </div>
      )}
      <div
        className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm ${
          isBot
            ? "bg-slate-100 text-slate-800 rounded-bl-md"
            : "bg-gradient-to-br from-primary to-primary/90 text-white rounded-br-md"
        }`}
      >
        <p className="mb-0">{message.text}</p>
        <p
          className={`text-[10px] mt-1 mb-0 ${
            isBot ? "text-slate-400" : "text-white/60"
          }`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
};

// ── Auto-replies for demo ─────────────────────────────────────────────────────
const BOT_REPLIES = [
  "Thanks for reaching out! Let me look into that for you. 🔍",
  "Great question! Here's what I found — you can manage that from the Settings tab.",
  "I understand. Let me connect you with a team member who can assist further.",
  "Sure thing! You can find that information in the Dashboard overview section.",
  "That's a common question! The answer is in your account settings under Notifications.",
];

const getTimeString = () => {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

// ── Main Chatbot Component ────────────────────────────────────────────────────
const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [hasUnread, setHasUnread] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const simulateBotReply = () => {
    setIsTyping(true);
    const delay = 1000 + Math.random() * 1500;
    setTimeout(() => {
      const reply = BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)];
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: "bot",
          text: reply,
          time: getTimeString(),
        },
      ]);
      setIsTyping(false);
      if (!isOpen) setHasUnread(true);
    }, delay);
  };

  const handleSend = (text) => {
    const msgText = text || inputValue.trim();
    if (!msgText) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: msgText,
        time: getTimeString(),
      },
    ]);
    setInputValue("");
    setShowQuickReplies(false);
    simulateBotReply();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* ── Chat Panel ─────────────────────────────────────────────── */}
      <div
        className={`fixed bottom-20 right-4 md:bottom-6 md:right-6 z-[9998] w-[calc(100vw-2rem)] max-w-[380px] transition-all duration-300 origin-bottom-right ${
          isOpen
            ? "scale-100 opacity-100 translate-y-0 pointer-events-auto"
            : "scale-95 opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-[min(520px,75vh)] rounded-2xl bg-white shadow-2xl shadow-black/15 border border-slate-200/60 overflow-hidden">
          {/* Header */}
          <div className="relative flex items-center gap-3 px-4 py-3.5 bg-gradient-to-r from-primary to-primary/85 shrink-0">
            {/* Decorative circles */}
            <div className="absolute -top-6 -right-6 size-20 rounded-full bg-white/5" />
            <div className="absolute -bottom-4 -left-4 size-14 rounded-full bg-white/5" />

            <div className="relative size-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0 ring-2 ring-white/20">
              <RiRobot2Line size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0 relative">
              <p className="text-sm font-bold text-white truncate leading-tight mb-0">
                Kaleidoscope Assistant
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-white/70 font-medium">
                  Online • Typically replies instantly
                </span>
              </div>
            </div>
            <div className="flex items-center gap-0.5 relative">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all duration-150"
                title="Minimize"
              >
                <FiMinimize2 size={14} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all duration-150"
                title="Close"
              >
                <FiX size={14} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 bg-gradient-to-b from-slate-50/50 to-white min-h-0 scrollbar-thin">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          {showQuickReplies && (
            <div className="px-4 pb-2 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none">
              <QuickReply text="Get started" onClick={handleSend} />
              <QuickReply text="Report an issue" onClick={handleSend} />
              <QuickReply text="Talk to support" onClick={handleSend} />
            </div>
          )}

          {/* Input */}
          <div className="px-3 py-3 border-t border-slate-100 shrink-0 bg-white">
            <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-1.5 border border-slate-200/60 focus-within:border-primary/40 focus-within:bg-white transition-all duration-200">
              <button className="shrink-0 p-1 text-slate-400 hover:text-primary transition-colors">
                <FiPaperclip size={15} />
              </button>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message…"
                className="flex-1 bg-transparent text-sm placeholder:text-slate-400 outline-none border-none h-8 min-w-0 focus:outline-none focus:border-none focus:ring-0 p-0"
              />
              <button className="shrink-0 p-1 text-slate-400 hover:text-primary transition-colors">
                <FiSmile size={15} />
              </button>
              <button
                onClick={() => handleSend()}
                disabled={!inputValue.trim()}
                className={`shrink-0 size-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                  inputValue.trim()
                    ? "bg-primary text-white shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                <FiSend size={14} />
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-2 mb-0">
              Powered by Kaleidoscope AI
            </p>
          </div>
        </div>
      </div>

      {/* ── Floating Action Button ─────────────────────────────────── */}
      <button
        id="chatbot-fab"
        onClick={() => setIsOpen((v) => !v)}
        className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[9999] size-13 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group ${
          isOpen
            ? "bg-slate-700 hover:bg-slate-800 shadow-slate-700/30 rotate-0"
            : "bg-gradient-to-br from-primary to-primary/80 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
        }`}
        title={isOpen ? "Close chat" : "Open chat"}
      >
        {/* Unread badge */}
        {hasUnread && !isOpen && (
          <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-red-500 border-2 border-white flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">1</span>
          </span>
        )}

        {/* Ping animation */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping opacity-20" />
        )}

        <FiMessageCircle
          size={22}
          className={`text-white transition-all duration-300 ${
            isOpen ? "rotate-90 scale-0 absolute" : "rotate-0 scale-100"
          }`}
        />
        <FiX
          size={22}
          className={`text-white transition-all duration-300 ${
            isOpen ? "rotate-0 scale-100" : "-rotate-90 scale-0 absolute"
          }`}
        />
      </button>
    </>
  );
};

export default Chatbot;

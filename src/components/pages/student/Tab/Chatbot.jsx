import React, { useState, useRef, useEffect } from "react";
import { FiThumbsUp, FiThumbsDown, FiSend } from "react-icons/fi";
import { BsEmojiSmile } from "react-icons/bs";

const BOT_AVATAR = null; // replace with bot image path if available
const USER_AVATAR = null; // replace with user image path if available

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "bot",
    type: "text",
    text: "Hi Alex! 👋 I'm your Kaleidoscope assistant. I can help you with your schedule, course registration, or finding campus resources. What's on your mind today?",
    time: "10:02 AM",
  },
  {
    id: 2,
    role: "user",
    type: "text",
    text: "Can you tell me where my next class is? I think it's Computer Science 101.",
    time: "10:03 AM",
    delivered: true,
  },
  {
    id: 3,
    role: "bot",
    type: "rich",
    text: "Checking your schedule... 🔍",
    body: (
      <>
        You have{" "}
        <span className="text-primary font-semibold">Computer Science 101</span>{" "}
        with Dr. Aris starting in 15 minutes. It's located in{" "}
        <span className="text-primary font-semibold">Building 4, Room 202</span>
        .
      </>
    ),
    mapImage: "https://placehold.co/200x100/e2f4f5/019FAB?text=Building+4+Map",
    mapLabel: "Building 4, Room 202",
    mapLink: "#",
    helpful: null,
    time: "10:04 AM",
  },
];

// ── Avatars ──────────────────────────────────────────────────────────────────
const BotAvatar = () => (
  <div className="size-8 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center shrink-0">
    <img
      src="/logo.png"
      alt="bot"
      className="size-4 object-contain"
      onError={(e) => {
        e.target.style.display = "none";
      }}
    />
    <span className="text-primary text-xs font-bold hidden only:block">K</span>
  </div>
);

const UserAvatar = () => (
  <div className="size-7 rounded-full bg-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
    {USER_AVATAR ? (
      <img src={USER_AVATAR} alt="user" className="size-full object-cover" />
    ) : (
      <span className="text-[10px] font-bold text-dark-500">AC</span>
    )}
  </div>
);

// ── Individual message bubbles ────────────────────────────────────────────────
const BotBubble = ({ msg, onHelpful }) => (
  <div className="flex items-end gap-2.5 max-w-[80%]">
    <BotAvatar />
    <div className="space-y-1">
      {msg.type === "text" && (
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-dark-700 leading-relaxed">
          {msg.text}
        </div>
      )}

      {msg.type === "rich" && (
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3 space-y-2.5 text-sm text-dark-700 leading-relaxed">
          <p className="font-medium text-dark-800">{msg.text}</p>
          <p>{msg.body}</p>
          {/* Map card */}
          <div className="rounded-xl overflow-hidden border border-slate-200 w-fit">
            <img
              src={msg.mapImage}
              alt={msg.mapLabel}
              className="w-[200px] h-[100px] object-cover"
            />
            <div className="px-3 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-1">
              <span className="text-xs text-dark-500">{msg.mapLabel}</span>
              <a
                href={msg.mapLink}
                className="text-xs text-primary font-semibold hover:underline ml-1"
              >
                View Map ↗
              </a>
            </div>
          </div>
          {/* Helpful */}
          <div className="flex items-center gap-3 pt-1 border-t border-slate-100">
            <span className="text-[10px] uppercase tracking-wider text-dark-400 font-semibold">
              Was this helpful?
            </span>
            <button
              onClick={() => onHelpful?.(msg.id, true)}
              className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg transition-all ${
                msg.helpful === true
                  ? "bg-primary/10 text-primary"
                  : "text-dark-400 hover:text-primary hover:bg-primary/5"
              }`}
            >
              <FiThumbsUp size={12} /> Yes
            </button>
            <button
              onClick={() => onHelpful?.(msg.id, false)}
              className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg transition-all ${
                msg.helpful === false
                  ? "bg-red-50 text-red-400"
                  : "text-dark-400 hover:text-red-400 hover:bg-red-50"
              }`}
            >
              <FiThumbsDown size={12} /> No
            </button>
          </div>
        </div>
      )}

      <p className="text-[10px] text-dark-400 pl-1">{msg.time}</p>
    </div>
  </div>
);

const UserBubble = ({ msg }) => (
  <div className="flex items-end gap-2 justify-end max-w-[75%] ml-auto">
    <div className="space-y-1 items-end flex flex-col">
      <div className="bg-primary text-white rounded-2xl rounded-br-sm px-4 py-3 text-sm leading-relaxed">
        {msg.text}
      </div>
      <div className="flex items-center gap-1 pr-1">
        <p className="text-[10px] text-dark-400">{msg.time}</p>
        {msg.delivered && <span className="text-[10px] text-primary">✓✓</span>}
      </div>
    </div>
    <UserAvatar />
  </div>
);

const TypingIndicator = () => (
  <div className="flex items-end gap-2.5">
    <BotAvatar />
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3">
      <div className="flex gap-1 items-center h-4">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-slate-300 animate-bounce"
            style={{ animationDelay: `${i * 150}ms`, animationDuration: "1s" }}
          />
        ))}
      </div>
    </div>
  </div>
);

// ── Main Chatbot component ────────────────────────────────────────────────────
const Chatbot = () => {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const userMsg = {
      id: Date.now(),
      role: "user",
      type: "text",
      text: trimmed,
      time: now,
      delivered: true,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          type: "text",
          text: "I'm looking into that for you. Is there anything else I can help with?",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 1800);
  };

  const handleHelpful = (id, value) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, helpful: value } : m)),
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* ── Header ── */}
      <div className="flex items-center gap-3 px-6 py-4 bg-white border-b border-slate-100 shrink-0">
        <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
          <img
            src="/logo.png"
            alt="bot"
            className="size-4 object-contain"
            onError={() => {}}
          />
        </div>
        <div>
          <h2 className="text-sm font-bold text-dark-800">Academic Bot</h2>
        </div>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-dark-400">Online</span>
        </span>
      </div>

      {/* ── Messages area ── */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
        {/* Date divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-dark-400 px-2">
            Today
          </span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {messages.map((msg) =>
          msg.role === "bot" ? (
            <BotBubble key={msg.id} msg={msg} onHelpful={handleHelpful} />
          ) : (
            <UserBubble key={msg.id} msg={msg} />
          ),
        )}

        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* ── Input bar ── */}
      <div className="px-4 pb-4 pt-2 bg-white border-t border-slate-100 shrink-0">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5">
          <input
            className="flex-1 bg-transparent text-sm text-dark-700 placeholder:text-dark-400 outline-none border-none"
            placeholder="Type your question here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button className="text-dark-400 hover:text-primary transition-colors p-1">
            <BsEmojiSmile size={18} />
          </button>
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="size-8 rounded-xl bg-primary disabled:bg-slate-200 text-white flex items-center justify-center transition-all hover:bg-primary/90 shrink-0"
          >
            <FiSend size={14} />
          </button>
        </div>
        <p className="text-center text-[10px] text-dark-400 mt-2">
          Kaleidoscope Academic Bot can make mistakes. Verify important info
          with your advisor.
        </p>
      </div>
    </div>
  );
};

export default Chatbot;

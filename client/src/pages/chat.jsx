// src/pages/Chat.jsx
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChatBot from "../components/Chatbox";

const INIT_MESSAGES = {
  1: [
    { id: 1, text: "Hey! How are you? 😊",                mine: false, time: "9:30 AM" },
    { id: 2, text: "I'm great! Working on ChatMasala 🌶️", mine: true,  time: "9:31 AM" },
    { id: 3, text: "Looks spicy 🔥",                       mine: false, time: "9:32 AM" },
  ],
  2: [
    { id: 1, text: "Send me the design file when ready",   mine: false, time: "10:00 AM" },
    { id: 2, text: "Sure, give me 10 mins!",               mine: true,  time: "10:02 AM" },
  ],
  3: [{ id: 1, text: "See you tomorrow at standup!",       mine: false, time: "8:45 AM"  }],
  4: [{ id: 1, text: "Ok noted 👍",                        mine: false, time: "Yesterday" }],
  5: [{ id: 1, text: "What's the plan for tonight?",       mine: false, time: "7:00 PM"  }],
  6: [{ id: 1, text: "Catch you later bro!",               mine: false, time: "Monday"   }],
};

const AUTO_REPLIES = ["Got it! 👍", "Sure thing!", "Sounds good 🌶️", "Ok!", "Interesting..."];

const statusLabel = {
  online:  "● Online",
  away:    "◐ Away",
  offline: "○ Offline",
};

const statusClass = {
  online:  "text-green-400",
  away:    "text-yellow-400",
  offline: "text-gray-500",
};

const statusDotClass = {
  online:  "bg-green-400",
  away:    "bg-yellow-400",
  offline: "bg-gray-500",
};

export default function Chat() {
  const [activeId, setActiveId]       = useState(1);
  const [allMessages, setAllMessages] = useState(INIT_MESSAGES);
  const [input, setInput]             = useState("");
  const [typing, setTyping]           = useState(false);
  const bottomRef                     = useRef(null);

  const activeUser = INIT_MESSAGES[activeId];
  const messages   = allMessages[activeId] || [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setInput("");

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = { id: Date.now(), text: trimmed, mine: true, time: now };

    setAllMessages(prev => ({
      ...prev,
      [activeId]: [...(prev[activeId] || []), userMsg],
    }));

    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = {
        id:   Date.now() + 1,
        text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
        mine: false,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setAllMessages(prev => ({
        ...prev,
        [activeId]: [...(prev[activeId] || []), reply],
      }));
    }, 1800);
  };

  const handleBotAsk = (prompt) => {
    const now     = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = { id: Date.now(),     text: prompt,                                                        mine: true,  time: now };
    const botMsg  = { id: Date.now() + 1, text: BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)],  mine: false, bot: true, time: now };
    setAllMessages(prev => ({
      ...prev,
      [activeId]: [...(prev[activeId] || []), userMsg, botMsg],
    }));
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-900">

      {/* Sidebar */}
      <Sidebar activeId={activeId} onSelect={setActiveId} />

      {/* ChatBox */}
      <div className="flex flex-col flex-1 h-screen overflow-hidden">

        {/* Chat Header */}
        <div className="flex items-center gap-3 px-5 py-3 bg-neutral-950 border-b border-orange-900/20 shrink-0">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-xl">
              {activeUser.avatar}
            </div>
            <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-neutral-950 ${statusDotClass[activeUser.status]}`} />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-orange-100 truncate">{activeUser.name}</p>
            <p className={`text-xs ${statusClass[activeUser.status]}`}>
              {statusLabel[activeUser.status]}
            </p>
          </div>

          <div className="flex gap-3">
            {["📞", "📹", "⋯"].map(ic => (
              <button
                key={ic}
                className="text-lg text-orange-900 hover:text-orange-500 transition bg-transparent border-none cursor-pointer"
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3 scrollbar-thin scrollbar-thumb-orange-900 scrollbar-track-transparent">
          {messages.map(msg => (
            <div key={msg.id} className="flex flex-col">
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[65%]
                  ${msg.mine
                    ? "self-end bg-gradient-to-br from-orange-500 to-red-700 text-white rounded-br-sm"
                    : msg.bot
                      ? "self-start bg-orange-500/10 border border-orange-500/20 text-orange-100 rounded-bl-sm"
                      : "self-start bg-white/5 border border-orange-900/20 text-orange-100 rounded-bl-sm"
                  }`}
              >
                {msg.bot && (
                  <span className="block text-xs text-orange-500 mb-1">🤖 Masala AI</span>
                )}
                {msg.text}
              </div>
              <span className={`text-xs mt-1 px-1 text-orange-950 ${msg.mine ? "self-end" : "self-start"}`}>
                {msg.time}
              </span>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="self-start flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm bg-white/5 border border-orange-900/20">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce [animation-delay:300ms]" />
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3 bg-neutral-950 border-t border-orange-900/20 shrink-0">
          {["😊", "📎"].map(ic => (
            <button
              key={ic}
              className="text-xl text-orange-900 hover:text-orange-500 transition bg-transparent border-none cursor-pointer shrink-0"
            >
              {ic}
            </button>
          ))}

          <input
            className="flex-1 bg-white/5 border border-orange-900/30 rounded-full px-5 py-2.5 text-sm text-orange-100 placeholder-orange-950 outline-none focus:border-orange-500 focus:bg-orange-950/20 transition"
            placeholder={`Message ${activeUser.name}...`}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKey}
          />

          <button
            onClick={() => handleSend(input)}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-700 text-white flex items-center justify-center shrink-0 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30 transition cursor-pointer border-none"
          >
            ➤
          </button>
        </div>
      </div>

      {/* ChatBot */}
      <ChatBot onAsk={handleBotAsk} />
    </div>
  );
}
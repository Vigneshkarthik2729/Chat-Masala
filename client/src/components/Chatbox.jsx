// src/components/ChatBot.jsx

export const BOT_REPLIES = [
  "🌶️ Spicy question! Here's my take...",
  "Let me cook up an answer for you! 🍳",
  "Bold move! ChatMasala approves 🔥",
  "Great question! Go for it! 🚀",
  "Hotter than you think 🌶️",
];

const SUGGESTIONS = [
  { icon: "📝", label: "Summarise chat" },
  { icon: "✍️", label: "Write a reply" },
  { icon: "🌐", label: "Translate message" },
  { icon: "🌶️", label: "Fun spicy fact" },
  { icon: "😄", label: "Add emoji vibe" },
];

export default function ChatBot({ onAsk }) {
  return (
    <div className="hidden lg:flex flex-col w-52 shrink-0 h-screen bg-neutral-950 border-l border-orange-900/30">

      {/* Header */}
      <div className="px-4 py-4 border-b border-orange-900/20">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-lg shrink-0">
            🤖
          </div>
          <div>
            <p className="text-sm font-semibold text-orange-100">Masala AI</p>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              <p className="text-xs text-orange-900">Always ready</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-900 mb-3">
          Quick Actions
        </p>

        {SUGGESTIONS.map(({ icon, label }) => (
          <button
            key={label}
            onClick={() => onAsk(label)}
            className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium text-orange-100 bg-orange-500/5 border border-orange-900/20 hover:bg-orange-500/15 hover:border-orange-500/40 transition cursor-pointer"
          >
            <span className="mr-2">{icon}</span>{label}
          </button>
        ))}

        <div className="border-t border-orange-900/20 my-3" />

        <div className="rounded-xl p-3 text-xs text-orange-900 bg-orange-500/5 border border-orange-900/20">
          💡 Ask me anything or let me write a reply for you!
        </div>
      </div>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-orange-900/20">
        <p className="text-center text-xs text-orange-950">
          Powered by 🌶️ ChatMasala
        </p>
      </div>
    </div>
  );
}
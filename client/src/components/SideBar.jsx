import React from "react";
import { Link } from "react-router-dom";

export const USERS = [
  { id: 1, name: "Priya Sharma",  avatar: "🧕", status: "online",  last: "Hey! How are you?" },
  { id: 2, name: "Arjun Mehta",   avatar: "👨‍💻", status: "online",  last: "Send me the file" },
  { id: 3, name: "Deepa Nair",    avatar: "👩‍🎨", status: "away",    last: "See you tomorrow!" },
  { id: 4, name: "Rahul Verma",   avatar: "🧑‍🚀", status: "offline", last: "Ok noted 👍" },
  { id: 5, name: "Sneha Pillai",  avatar: "👩‍🔬", status: "online",  last: "What's the plan?" },
  { id: 6, name: "Karthik Raja",  avatar: "🧑‍🎤", status: "offline", last: "Catch you later" },
];

const statusDot = {
  online:  "bg-green-400",
  away:    "bg-yellow-400",
  offline: "bg-gray-500",
};

export default function Sidebar({ activeId, onSelect }) {
  return (
    <div className="w-64 shrink-0 h-screen flex flex-col bg-neutral-950 border-r border-orange-900/30">

      {/* Logo + Search */}
      <div className="px-4 pt-4 pb-3 border-b border-orange-900/20">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-700 flex items-center justify-center text-sm shrink-0">
            🌶️
          </div>
          <span className="text-xl font-black tracking-tight">
            <span className="text-orange-500">Chat</span>
            <span className="text-orange-300">Masala</span>
          </span>
        </div>

        <input
          placeholder="🔍 Search..."
          className="w-full bg-white/5 border border-orange-900/30 rounded-full px-4 py-1.5 text-xs text-orange-100 placeholder-orange-900 outline-none focus:border-orange-500 focus:bg-orange-950/30 transition"
        />
      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-900 px-2 mb-2">
          Contacts
        </p>

        {USERS.map(u => (
          <button
            key={u.id}
            onClick={() => onSelect(u.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition text-left
              ${activeId === u.id
                ? "bg-orange-500/20 border border-orange-500/30"
                : "hover:bg-orange-500/10 border border-transparent"
              }`}
          >
            <div className="relative shrink-0">
              <div className="w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-lg">
                {u.avatar}
              </div>
              <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-neutral-950 ${statusDot[u.status]}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-orange-100 truncate">{u.name}</p>
              <p className="text-xs text-orange-900 truncate">{u.last}</p>
            </div>
          </button>
        ))}
      </div>

      {/* My Profile */}
      <div className="flex items-center gap-3 px-4 py-3 border-t border-orange-900/20">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-700 flex items-center justify-center text-base shrink-0">
          🧑‍🍳
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-orange-100">You</p>
          <p className="text-xs text-orange-900">Active now</p>
        </div>
        <Link to="/settings">
          <span className="text-orange-900 hover:text-orange-500 cursor-pointer transition text-base">⚙️</span>
        </Link>
      </div>
    </div>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ChatMasalaLogin() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "linear-gradient(135deg, #1a0a00 0%, #2d0f00 100%)" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&family=DM+Sans:wght@400;500;600&display=swap');
        .logo-font { font-family: 'Playfair Display', serif; }
        .body-font { font-family: 'DM Sans', sans-serif; }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 18px rgba(255,107,53,0.35); }
          50% { box-shadow: 0 0 36px rgba(255,107,53,0.7); }
        }
        .shimmer {
          background: linear-gradient(90deg, #FF6B35, #FFD700, #FF6B35, #E84393, #FF6B35);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .ring { animation: spin-slow 10s linear infinite; }
        .card { animation: fadeUp 0.6s ease-out both; }
        .input-field {
          background: rgba(255,255,255,0.04);
          border: 1.5px solid rgba(255,107,53,0.2);
          color: #FFE0C0;
          transition: border-color 0.2s, background 0.2s;
          outline: none;
          width: 100%;
        }
        .input-field::placeholder { color: rgba(255,160,80,0.35); }
        .input-field:focus {
          border-color: #FF6B35;
          background: rgba(255,107,53,0.07);
        }
        .btn-primary {
          background: linear-gradient(135deg, #FF6B35, #C0392B);
          animation: pulse-glow 2.5s ease-in-out infinite;
          transition: transform 0.2s;
        }
        .btn-primary:hover { transform: translateY(-2px) scale(1.02); }
        .label { color: rgba(255,180,100,0.7); font-size: 0.78rem; font-weight: 500; margin-bottom: 6px; display: block; }
      `}</style>

      <div className="card body-font w-full max-w-sm rounded-3xl p-8 sm:p-10"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,107,53,0.15)", backdropFilter: "blur(12px)" }}>

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-14 h-14 flex items-center justify-center mb-3">
            <div className="ring absolute inset-0 rounded-full" style={{ border: "2px dashed rgba(255,107,53,0.4)" }} />
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
              style={{ background: "linear-gradient(135deg, #FF6B35, #C0392B)" }}>🌶️</div>
          </div>
          <div className="logo-font text-3xl font-black">
            <span style={{ color: "#FF6B35" }}>Chat</span>
            <span className="shimmer">Masala</span>
          </div>
          <p className="text-sm mt-1" style={{ color: "rgba(255,160,80,0.5)" }}>Welcome back 👋</p>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-5">

          {/* Email */}
          <div>
            <label className="label">Email Address</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base">✉️</span>
              <input
                name="email" value={form.email} onChange={handle}
                type="email" placeholder="you@example.com"
                className="input-field rounded-xl px-4 py-3 pl-11 text-sm"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="label" style={{ marginBottom: 0 }}>Password</label>
              <a href="#" className="text-xs font-medium" style={{ color: "#FF6B35" }}>Forgot password?</a>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base">🔑</span>
              <input
                name="password" value={form.password} onChange={handle}
                type={show ? "text" : "password"} placeholder="Enter password"
                className="input-field rounded-xl px-4 py-3 pl-11 pr-11 text-sm"
              />
              <button type="button" onClick={() => setShow(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-lg leading-none"
                style={{ color: "rgba(255,140,66,0.5)", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#FF6B35"}
                onMouseLeave={e => e.target.style.color = "rgba(255,140,66,0.5)"}>
                {show ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <Link to="/chat">
          <button className="btn-primary text-white font-semibold rounded-xl py-3.5 text-base mt-1 w-full" >
            Sign In →
          </button>
          </Link>

          {/* Register link */}
          <p className="text-center text-sm" style={{ color: "rgba(255,160,80,0.5)" }}>
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold" style={{ color: "#FF6B35" }}>Create one</Link>
          </p>

        </div>
      </div>
    </div>
  );
}
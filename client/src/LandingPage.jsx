import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "linear-gradient(135deg, #1a0a00 0%, #2d0f00 100%)" }}
    >

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@900&family=DM+Sans:wght@400;500&display=swap');
        .logo-font { font-family: 'Playfair Display', serif; }
        .body-font { font-family: 'DM Sans', sans-serif; }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255,107,53,0.4); }
          50% { box-shadow: 0 0 40px rgba(255,107,53,0.8); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .shimmer {
          background: linear-gradient(90deg, #FF6B35, #FFD700, #FF6B35, #E84393, #FF6B35);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        .ring { animation: spin-slow 10s linear infinite; }
        .fade1 { animation: fadeUp 0.6s ease-out 0.1s both; }
        .fade2 { animation: fadeUp 0.6s ease-out 0.3s both; }
        .fade3 { animation: fadeUp 0.6s ease-out 0.5s both; }
        .btn-primary {
          background: linear-gradient(135deg, #FF6B35, #C0392B);
          animation: pulse-glow 2.5s ease-in-out infinite;
          transition: transform 0.2s;
        }
        .btn-primary:hover { transform: translateY(-2px) scale(1.03); }
        .btn-outline {
          border: 1.5px solid rgba(255,107,53,0.45);
          transition: all 0.2s;
          color: rgba(255,200,150,0.85);
        }
        .btn-outline:hover {
          border-color: #FF6B35;
          background: rgba(255,107,53,0.1);
          transform: translateY(-2px);
        }
      `}</style>

      {/* Logo */}
      <div className="fade1 flex flex-col items-center mb-6">
        <div className="relative w-20 h-20 flex items-center justify-center mb-4">
          <div
            className="ring absolute inset-0 rounded-full"
            style={{ border: "2px dashed rgba(255,107,53,0.4)" }}
          />
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-3xl"
            style={{ background: "linear-gradient(135deg, #FF6B35, #C0392B)" }}
          >
            🌶️
          </div>
        </div>

        <div className="logo-font text-5xl sm:text-6xl font-black tracking-tight">
          <span style={{ color: "#FF6B35" }}>Chat</span>
          <span className="shimmer">Masala</span>
        </div>
      </div>

      {/* Tagline */}
      <p
        className="fade2 body-font text-center max-w-xs sm:max-w-sm text-base sm:text-lg mb-10"
        style={{ color: "rgba(255,180,120,0.6)", lineHeight: 1.7 }}
      >
        Bold conversations. Spicy ideas. AI with a kick — start chatting in seconds.
      </p>

      {/* Buttons with Routing */}
      <div className="fade3 flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-sm body-font">

        <Link to="/register" className="w-full">
          <button className="btn-primary text-white font-semibold rounded-full py-3.5 w-full text-base">
            Get Started →
          </button>
        </Link>

        <Link to="/login" className="w-full">
          <button className="btn-outline rounded-full py-3.5 w-full text-base font-medium">
            Already have account
          </button>
        </Link>

      </div>
    </div>
  );
}
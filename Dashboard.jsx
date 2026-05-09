import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [quickMood, setQuickMood] = useState("");

  // Full menu list with routes (matching other pages)
  const menuItems = [
    { name: "Home Feed", icon: "🏠", path: "/feed" },
    { name: "Features", icon: "✨", path: "/features" },
    { name: "Create Post", icon: "✍️", path: "/create-post" },
    { name: "My Posts", icon: "📂", path: "/my-posts" },
    { name: "Saved Posts", icon: "📌", path: "/saved" },
    { name: "Mood Tracker", icon: "📊", path: "/mood" },
    { name: "Professional Help", icon: "🩺", path: "/professionals" },
    { name: "Resources", icon: "📚", path: "/resources" },
    { name: "Dashboard", icon: "📋", path: "/dashboard" },
    { name: "Profile", icon: "👤", path: "/profile" },
    { name: "Notifications", icon: "🔔", path: "/notifications" },
    { name: "Settings", icon: "⚙️", path: "/settings" },
    { name: "Chat", icon: "💬", path: "/chat" },
    { name: "About", icon: "ℹ️", path: "/about" },
    { name: "Terms", icon: "📜", path: "/terms" },
  ];

  const moods = [
    { name: "Happy", emoji: "😊" },
    { name: "Neutral", emoji: "😐" },
    { name: "Stressed", emoji: "😣" },
    { name: "Sad", emoji: "😢" },
  ];

  // Determine active tab from current URL
  const activeItem = menuItems.find(item => location.pathname === item.path);

  return (
    <div className="flex h-screen bg-[#03040b] text-white font-['Comfortaa'] overflow-hidden">
      {/* Font + custom animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;500;600;700&display=swap');
        .gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .sidebar-shimmer {
          background: linear-gradient(135deg, rgba(129,140,248,0.05) 0%, rgba(192,132,252,0.05) 50%, rgba(56,189,248,0.05) 100%);
          background-size: 200% 200%;
          animation: shimmer-bg 6s ease infinite;
        }
        @keyframes shimmer-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .pill-glow { box-shadow: 0 0 10px rgba(129,140,248,0.6); }
        .shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transform: skewX(-20deg);
          animation: shimmer-btn 3s infinite;
        }
        @keyframes shimmer-btn {
          0% { left: -100%; }
          30% { left: 150%; }
          100% { left: 150%; }
        }
        .glow-border::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 28px;
          padding: 2px;
          background: linear-gradient(45deg, #818cf8, #c084fc, #38bdf8, #818cf8);
          background-size: 400% 400%;
          animation: borderGlow 6s ease infinite;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }
        .glow-border:hover::before { opacity: 1; }
        @keyframes borderGlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .link-underline {
          position: relative;
          text-shadow: 0 0 8px rgba(255,255,255,0.15);
        }
        .link-underline::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: #ffffff;
          box-shadow: 0 0 6px rgba(255,255,255,0.4);
          transition: width 0.3s ease;
        }
        .link-underline:hover::after {
          width: 100%;
        }
      `}</style>

      {/* Ambient orbs */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#818cf8] rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, 30, 0], y: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#a855f7] rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

      {/* ======== PREMIUM SIDEBAR (full menu) ======== */}
      <aside className="w-[260px] bg-[#03040b]/90 border-r border-[rgba(255,255,255,0.06)] backdrop-blur-xl flex flex-col p-6 sidebar-shimmer relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#818cf8]/40 to-transparent" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          className="text-2xl font-bold mb-10"
        >
          {"Silent".split("").map((char, i) => (
            <motion.span key={i} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="inline-block">
              {char}
            </motion.span>
          ))}
          {"Support".split("").map((char, i) => (
            <motion.span key={i + "S"} variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="inline-block text-[#818cf8] font-light">
              {char}
            </motion.span>
          ))}
        </motion.div>

        {/* Full navigation with routing */}
        <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
          {menuItems.map((item, idx) => (
            <motion.button
              key={item.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition relative cursor-pointer group`}
            >
              <motion.div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#818cf8]/20 to-[#c084fc]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {activeItem?.path === item.path && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#818cf8]/20 to-[#c084fc]/20"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <motion.span className="relative z-10" whileHover={{ rotate: [0, -5, 5, 0] }} transition={{ duration: 0.3 }}>
                {item.icon}
              </motion.span>
              <span className={`relative z-10 ${activeItem?.path === item.path ? "text-white" : "text-[#94a3b8]"}`}>
                {item.name}
              </span>
              {activeItem?.path === item.path && (
                <motion.div
                  layoutId="pill"
                  className="w-1.5 h-5 bg-[#818cf8] rounded-full ml-auto pill-glow z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </motion.button>
          ))}
        </nav>

        {/* Profile section */}
        <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-[rgba(129,140,248,0.08)] backdrop-blur-sm">
            <div className="w-9 h-9 bg-gradient-to-br from-[#818cf8] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-extrabold text-black">CR</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">CalmRiver23</p>
              <p className="text-xs text-[#94a3b8] truncate">Student</p>
            </div>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="mt-2 w-full text-left text-sm text-[#818cf8] font-semibold link-underline cursor-pointer"
          >
            View Profile
          </button>
        </div>

        {/* Logout */}
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "rgba(248,113,113,0.15)", borderColor: "rgba(248,113,113,0.4)" }}
          whileTap={{ scale: 0.98 }}
          className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[rgba(248,113,113,0.2)] text-[#f87171] text-sm font-semibold cursor-pointer transition relative overflow-hidden group"
        >
          <motion.span whileHover={{ x: [0, -2, 2, 0] }} transition={{ duration: 0.4 }}>🚪</motion.span>
          <span>Logout</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f87171]/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </aside>

      {/* ======== MAIN CONTENT (unchanged) ======== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center px-10 py-4 border-b border-[rgba(255,255,255,0.06)]">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dashboard..."
              className="w-80 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition"
            />
          </div>
          <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2">
            <div className="w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center text-xs font-bold text-black">CA</div>
            <span className="text-sm font-semibold">CalmRiver23</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <h1 className="text-4xl font-extrabold gradient-text">Welcome back, CalmRiver23</h1>
              <p className="text-[#94a3b8] mt-2">Here's your wellness summary</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
              {[
                { label: "Mood Today", value: "😐 Neutral", color: "from-[#fbbf24]/20 to-[#fbbf24]/5" },
                { label: "Posts This Week", value: "3", color: "from-[#818cf8]/20 to-[#818cf8]/5" },
                { label: "Support Received", value: "12", color: "from-[#34d399]/20 to-[#34d399]/5" },
                { label: "Upcoming Sessions", value: "1", color: "from-[#f472b6]/20 to-[#f472b6]/5" },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`relative p-6 bg-gradient-to-br ${card.color} border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border cursor-pointer`}
                >
                  <p className="text-[#94a3b8] text-sm">{card.label}</p>
                  <p className="text-2xl font-bold mt-2">{card.value}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border mb-10"
            >
              <h3 className="text-xl font-bold mb-4">How are you feeling right now?</h3>
              <div className="flex gap-4 flex-wrap">
                {moods.map(mood => (
                  <motion.button
                    key={mood.name}
                    onClick={() => setQuickMood(mood.name)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-5 py-3 rounded-2xl border cursor-pointer flex flex-col items-center gap-1 transition ${
                      quickMood === mood.name
                        ? "border-[#818cf8] bg-[rgba(129,140,248,0.1)] shadow-[0_0_15px_rgba(129,140,248,0.3)]"
                        : "border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.2)]"
                    }`}
                  >
                    <span className="text-2xl">{mood.emoji}</span>
                    <span className="text-xs text-[#94a3b8]">{mood.name}</span>
                  </motion.button>
                ))}
              </div>
              {quickMood && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-sm text-[#818cf8]"
                >
                  Mood logged: {quickMood} ✓
                </motion.p>
              )}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border">
                <h3 className="text-xl font-bold mb-4">Recent Posts</h3>
                <div className="space-y-3">
                  {["Feeling overwhelmed...", "Anxiety hitting hard...", "Grateful for this community"].map((text, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-3 bg-black/20 rounded-lg text-sm text-[#94a3b8] cursor-pointer hover:bg-black/30 transition"
                    >
                      {text}
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border">
                <h3 className="text-xl font-bold mb-4">Upcoming Appointments</h3>
                <p className="text-[#94a3b8]">No upcoming sessions</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate("/professionals")}
                  className="mt-4 px-5 py-2.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl cursor-pointer relative overflow-hidden shimmer shadow-lg shadow-blue-500/20"
                >
                  Book a Professional
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
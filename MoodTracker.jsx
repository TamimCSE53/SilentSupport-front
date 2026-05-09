import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const MoodTracker = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMood, setSelectedMood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Full menu list with routes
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

  // 16 moods with numerical value for graph
  const moods = [
    { id: 1, name: "Ecstatic", emoji: "🤩", color: "#fbbf24", value: 16 },
    { id: 2, name: "Happy", emoji: "😊", color: "#34d399", value: 14 },
    { id: 3, name: "Grateful", emoji: "🙏", color: "#60a5fa", value: 13 },
    { id: 4, name: "Calm", emoji: "😌", color: "#818cf8", value: 12 },
    { id: 5, name: "Loved", emoji: "🥰", color: "#f472b6", value: 11 },
    { id: 6, name: "Proud", emoji: "🦚", color: "#c084fc", value: 10 },
    { id: 7, name: "Neutral", emoji: "😐", color: "#94a3b8", value: 8 },
    { id: 8, name: "Bored", emoji: "😴", color: "#a8a29e", value: 7 },
    { id: 9, name: "Confused", emoji: "😕", color: "#f59e0b", value: 6 },
    { id: 10, name: "Anxious", emoji: "😟", color: "#fb923c", value: 5 },
    { id: 11, name: "Stressed", emoji: "😣", color: "#f87171", value: 4 },
    { id: 12, name: "Frustrated", emoji: "😤", color: "#ef4444", value: 3 },
    { id: 13, name: "Sad", emoji: "😢", color: "#818cf8", value: 2 },
    { id: 14, name: "Angry", emoji: "😠", color: "#dc2626", value: 2 },
    { id: 15, name: "Exhausted", emoji: "😩", color: "#9ca3af", value: 1 },
    { id: 16, name: "Overwhelmed", emoji: "😰", color: "#b91c1c", value: 1 },
  ];

  // Simulated week data
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weekMoodIds = [2, 2, 7, 11, 13, 2, 3];
  const weekValues = weekMoodIds.map(id => moods.find(m => m.id === id)?.value || 8);

  const width = 600, height = 150, padding = 20;
  const points = weekValues.map((v, i) => ({
    x: padding + (i / (weekValues.length - 1)) * (width - 2 * padding),
    y: height - padding - (v / 16) * (height - 2 * padding),
  }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const weeklySummary = {};
  weekMoodIds.forEach(id => {
    const mood = moods.find(m => m.id === id);
    if (mood) weeklySummary[mood.name] = (weeklySummary[mood.name] || 0) + 1;
  });

  const daysInMonth = 30;
  const monthlyMoodIds = Array.from({ length: daysInMonth }, () =>
    Math.floor(Math.random() * 16) + 1
  );

  useEffect(() => { setTimeout(() => setLoading(false), 600); }, []);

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
        .link-underline:hover::after { width: 100%; }
      `}</style>

      {/* Ambient floating orbs */}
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

      {/* Premium Sidebar */}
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center px-10 py-4 border-b border-[rgba(255,255,255,0.06)]">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search moods..."
              className="w-80 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition"
            />
          </div>
          <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2">
            <div className="w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center text-xs font-bold text-black">CA</div>
            <span className="text-sm font-semibold">CalmRiver23</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              {/* Animated heading */}
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                className="text-4xl font-extrabold gradient-text"
              >
                {"Mood Tracker".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="inline-block"
                    style={char === " " ? { width: "0.3em" } : {}}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.h1>
              <p className="text-[#94a3b8] mt-2">Track your emotional landscape with 16 moods</p>
            </motion.div>

            {loading ? (
              <div className="flex justify-center items-center h-40">
                <motion.div
                  className="w-10 h-10 border-4 border-[#818cf8] border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Mood selector grid */}
                <motion.div
                  className="relative md:col-span-2 p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                >
                  <h3 className="text-xl font-bold mb-4">How are you feeling right now?</h3>
                  <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
                    {moods.map(mood => (
                      <motion.div
                        key={mood.id}
                        onClick={() => setSelectedMood(mood.id)}
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-3 rounded-2xl border cursor-pointer flex flex-col items-center gap-2 transition ${
                          selectedMood === mood.id
                            ? "border-[#818cf8] bg-[rgba(129,140,248,0.15)] shadow-[0_0_15px_rgba(129,140,248,0.3)]"
                            : "border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.2)]"
                        }`}
                      >
                        <motion.span
                          className="text-2xl"
                          animate={{ scale: selectedMood === mood.id ? [1, 1.3, 1] : 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          {mood.emoji}
                        </motion.span>
                        <span className="text-xs text-[#94a3b8]">{mood.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Weekly Trend Line Graph */}
                <motion.div
                  className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                >
                  <h3 className="text-xl font-bold mb-4">Weekly Trend</h3>
                  <div className="w-full h-48">
                    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
                      {[...Array(5)].map((_, i) => {
                        const y = padding + (i / 4) * (height - 2 * padding);
                        return (
                          <line key={i} x1={padding} y1={y} x2={width - padding} y2={y}
                            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                        );
                      })}
                      {[16, 12, 8, 4, 0].map((val, i) => {
                        const y = padding + (i / 4) * (height - 2 * padding);
                        return (
                          <text key={i} x={padding - 10} y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="10">
                            {val}
                          </text>
                        );
                      })}
                      {weekDays.map((day, i) => {
                        const x = padding + (i / (weekDays.length - 1)) * (width - 2 * padding);
                        return (
                          <text key={day} x={x} y={height - 5} textAnchor="middle" fill="#94a3b8" fontSize="10">
                            {day}
                          </text>
                        );
                      })}
                      <motion.path
                        d={linePath}
                        fill="none"
                        stroke="url(#lineGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                      />
                      {points.map((p, i) => (
                        <motion.circle
                          key={i}
                          cx={p.x} cy={p.y} r="4"
                          fill={moods.find(m => m.id === weekMoodIds[i])?.color || "#818cf8"}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                        />
                      ))}
                      <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#818cf8" />
                          <stop offset="100%" stopColor="#c084fc" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </motion.div>

                {/* Weekly Summary */}
                <motion.div
                  className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                >
                  <h3 className="text-xl font-bold mb-4">Weekly Summary</h3>
                  <div className="space-y-2">
                    {Object.entries(weeklySummary).map(([moodName, count], i) => {
                      const mood = moods.find(m => m.name === moodName);
                      return (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-sm text-[#94a3b8]">{moodName}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-black/30 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ backgroundColor: mood?.color || "#818cf8" }}
                                initial={{ width: 0 }}
                                animate={{ width: `${(count / 7) * 100}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                              />
                            </div>
                            <span className="text-sm font-semibold">{count}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Monthly Mood Calendar Grid */}
                <motion.div
                  className="relative md:col-span-2 p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                >
                  <h3 className="text-xl font-bold mb-4">Month at a Glance</h3>
                  <div className="grid grid-cols-7 gap-1">
                    {["S","M","T","W","T","F","S"].map((d, i) => (
                      <div key={i} className="text-center text-xs text-[#94a3b8] font-semibold mb-1">{d}</div>
                    ))}
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={"empty" + i} />
                    ))}
                    {monthlyMoodIds.map((moodId, i) => {
                      const mood = moods.find(m => m.id === moodId);
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.02 }}
                          whileHover={{ scale: 1.2, zIndex: 10 }}
                          className="p-1 rounded-md flex items-center justify-center cursor-pointer"
                          style={{ backgroundColor: mood?.color + "30" }}
                        >
                          <span className="text-xs">{mood?.emoji}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MoodTracker;
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const Notifications = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sidebar menu items with paths (same order, with badge for notifications)
  const menuItems = [
    { name: "Home Feed", icon: "🏠", path: "/feed" },
    { name: "Features", icon: "✨", path: "/features" },
    { name: "Create Post", icon: "✍️", path: "/create-post" },
    { name: "My Posts", icon: "📂", path: "/my-posts" },
    { name: "Saved Posts", icon: "📌", path: "/saved" },
    { name: "Mood Tracker", icon: "📊", path: "/mood" },
    { name: "Professional Help", icon: "🩺", path: "/professionals" },
    { name: "Resources", icon: "📚", path: "/resources" },
    { name: "Settings", icon: "⚙️", path: "/settings" },
    { name: "Notifications", icon: "🔔", path: "/notifications", badge: true },
    { name: "Dashboard", icon: "📋", path: "/dashboard" },
    { name: "Profile", icon: "👤", path: "/profile" },
    { name: "Chat", icon: "💬", path: "/chat" },
    { name: "About", icon: "ℹ️", path: "/about" },
    { name: "Terms", icon: "📜", path: "/terms" },
  ];

  useEffect(() => {
    setTimeout(() => {
      setNotifs([
        { id: 1, text: "Your post received a supportive comment.", time: "2h ago", read: false },
        { id: 2, text: "New resource added: Managing Stress.", time: "5h ago", read: false },
        { id: 3, text: "Mood summary ready.", time: "1d ago", read: true },
        { id: 4, text: "Professional Dr. Emily Rodriguez viewed your profile.", time: "2d ago", read: true },
        { id: 5, text: "You have an upcoming session tomorrow.", time: "3d ago", read: false },
      ]);
      setLoading(false);
    }, 700);
  }, []);

  const markRead = (id) => setNotifs(notifs.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, read: true })));
  const unreadCount = notifs.filter(n => !n.read).length;

  // Determine active tab based on current route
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

      {/* ======== PREMIUM SIDEBAR ======== */}
      <aside className="w-[260px] bg-[#03040b]/90 border-r border-[rgba(255,255,255,0.06)] backdrop-blur-xl flex flex-col p-6 sidebar-shimmer relative overflow-hidden">
        {/* Top glow line */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#818cf8]/40 to-transparent" />

        {/* Animated brand */}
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

        {/* Navigation with routing */}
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
              {/* Hover gradient */}
              <motion.div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#818cf8]/20 to-[#c084fc]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Active background */}
              {activeItem?.path === item.path && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#818cf8]/20 to-[#c084fc]/20"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              {/* Icon */}
              <motion.span
                className="relative z-10"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.3 }}
              >
                {item.icon}
              </motion.span>
              {/* Label */}
              <span className={`relative z-10 ${activeItem?.path === item.path ? "text-white" : "text-[#94a3b8]"}`}>
                {item.name}
              </span>
              {/* Notification badge */}
              {item.badge && unreadCount > 0 && (
                <span className="ml-auto bg-[#818cf8] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center z-10">
                  {unreadCount}
                </span>
              )}
              {/* Active pill indicator */}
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
            <div className="w-9 h-9 bg-gradient-to-br from-[#818cf8] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-extrabold text-black">
              CR
            </div>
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

        {/* Logout button */}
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

      {/* ======== MAIN CONTENT ======== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex justify-between items-center px-10 py-4 border-b border-[rgba(255,255,255,0.06)]">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications..."
              className="w-80 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition"
            />
          </div>
          <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2">
            <div className="w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center text-xs font-bold text-black">CA</div>
            <span className="text-sm font-semibold">CalmRiver23</span>
          </div>
        </header>

        {/* Scrollable notification content */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl font-extrabold gradient-text">Notifications</h1>
              <p className="text-[#94a3b8] mt-2">Stay updated with your community</p>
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
              <div className="space-y-3">
                {notifs.map((n) => (
                  <motion.div
                    key={n.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => markRead(n.id)}
                    className={`relative p-4 rounded-2xl border cursor-pointer flex justify-between items-start backdrop-blur-md transition ${
                      n.read
                        ? "bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.06)]"
                        : "bg-[rgba(129,140,248,0.05)] border-[#818cf8]/30 shadow-[0_0_12px_rgba(129,140,248,0.1)]"
                    }`}
                  >
                    <div className="flex-1">
                      <p className={`text-sm ${n.read ? "text-[#94a3b8]" : "text-white font-semibold"}`}>
                        {n.text}
                      </p>
                      <span className="text-xs text-[#94a3b8] mt-1 block">{n.time}</span>
                    </div>
                    {!n.read && (
                      <motion.div
                        className="w-2.5 h-2.5 bg-[#818cf8] rounded-full mt-1.5"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    )}
                  </motion.div>
                ))}
                {notifs.length === 0 && (
                  <p className="text-center text-[#94a3b8] py-10">No notifications yet.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Notifications;
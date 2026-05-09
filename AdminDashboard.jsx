import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    { name: "Dashboard", icon: "📊", path: "/admin/dashboard" },
    { name: "Posts", icon: "📝", path: "/admin/posts" },
    { name: "Users", icon: "👥", path: "/admin/users" },
    { name: "Students", icon: "🎓", path: "/admin/students" },
    { name: "Professionals", icon: "🩺", path: "/admin/professionals" },
    { name: "Ban / Suspend", icon: "🚫", path: "/admin/ban" },
    { name: "Crisis Keywords", icon: "🔴", path: "/admin/crisis-keywords" },
    { name: "Moderation", icon: "⚖️", path: "/admin/moderation" },
    { name: "Analytics", icon: "📈", path: "/admin/analytics" },
    { name: "Settings", icon: "⚙️", path: "/admin/settings" },
  ];

  // Determine active tab from current route
  const activeItem = sidebarItems.find(item => location.pathname === item.path);

  const stats = [
    { label: "Total Users", value: "1,245", icon: "👥", accent: "#f59e0b" },
    { label: "Flagged Posts", value: "12", icon: "🚩", accent: "#ef4444" },
    { label: "Pending Verifications", value: "5", icon: "⏳", accent: "#fbbf24" },
    { label: "Active Professionals", value: "38", icon: "🩺", accent: "#10b981" },
  ];

  return (
    <div className="flex h-screen bg-[#0c0c0e] text-white font-['Inter'] overflow-hidden">
      {/* Admin theme custom styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        .sidebar-bg {
          background: rgba(10,10,12,0.9);
          backdrop-filter: blur(30px);
          border-right: 1px solid rgba(245,158,11,0.08);
        }
        .gold-glow {
          box-shadow: 0 0 20px rgba(245,158,11,0.15);
        }
        .active-pill {
          box-shadow: 0 0 18px rgba(245,158,11,0.6);
        }
        .stat-card {
          background: rgba(20,20,22,0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.04);
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          border-color: rgba(245,158,11,0.3);
          box-shadow: 0 0 20px rgba(245,158,11,0.08);
        }
        .shimmer::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245,158,11,0.1), transparent);
          transform: skewX(-20deg);
          animation: shimmer 4s infinite;
        }
        @keyframes shimmer {
          0% { left: -100%; }
          30% { left: 150%; }
          100% { left: 150%; }
        }
      `}</style>

      {/* ======== ADMIN SIDEBAR ======== */}
      <aside className="w-[280px] sidebar-bg flex flex-col p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Admin<span className="text-amber-400 font-light ml-2">Panel</span>
          </span>
        </motion.div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto pr-1">
          {sidebarItems.map((item, idx) => (
            <motion.button
              key={item.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.3 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition relative cursor-pointer group ${
                activeItem?.path === item.path
                  ? "bg-amber-500/10 text-white border border-amber-500/20 gold-glow"
                  : "text-[#94a3b8] hover:text-white border border-transparent"
              }`}
            >
              <motion.div className="absolute inset-0 rounded-xl bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {activeItem?.path === item.path && (
                <motion.div
                  layoutId="admin-pill"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-amber-400 rounded-r-full active-pill"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10 text-lg">{item.icon}</span>
              <span className="relative z-10">{item.name}</span>
            </motion.button>
          ))}
        </nav>

        {/* Admin profile */}
        <div className="mt-auto pt-4 border-t border-[rgba(245,158,11,0.1)]">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-amber-500/5 backdrop-blur-sm">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-xs font-extrabold text-black">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">AdminMaster</p>
              <p className="text-xs text-[#94a3b8] truncate">Super Admin</p>
            </div>
          </div>
          <button className="mt-2 w-full text-left text-sm text-amber-400 font-semibold hover:text-white transition cursor-pointer">
            View Profile
          </button>
        </div>

        {/* Logout */}
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "rgba(239,68,68,0.15)", borderColor: "rgba(239,68,68,0.4)" }}
          whileTap={{ scale: 0.98 }}
          className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400 text-sm font-semibold cursor-pointer transition relative overflow-hidden group"
        >
          <span>🚪</span> Logout
        </motion.button>
      </aside>

      {/* ======== MAIN CONTENT ======== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex justify-between items-center px-10 py-5 border-b border-[rgba(245,158,11,0.08)]">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Admin Overview</h1>
            <p className="text-sm text-[#94a3b8] mt-1">Monitor and manage the platform</p>
          </div>
          <div className="flex items-center gap-5">
            <input
              type="text"
              placeholder="Search..."
              className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none focus:border-amber-400 transition w-56"
            />
            <div className="relative cursor-pointer">
              <span className="text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full text-[10px] flex items-center justify-center font-bold text-black">3</span>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-7xl mx-auto space-y-10">
            {/* Stats cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="stat-card p-6 rounded-3xl cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-2xl">{stat.icon}</span>
                    <span className="text-xs font-bold bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded-full">+2.5%</span>
                  </div>
                  <p className="text-[#94a3b8] text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold mt-2" style={{ color: stat.accent }}>
                    {stat.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Charts & recent flagged */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* User registrations chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:col-span-2 p-6 stat-card rounded-3xl"
              >
                <h3 className="text-lg font-bold mb-4 text-white">User Registrations (Last 7 Days)</h3>
                <div className="h-40 flex items-end gap-2">
                  {[30, 45, 20, 60, 50, 70, 80].map((val, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-amber-500/60 to-amber-500/20 rounded-t-lg"
                      initial={{ height: 0 }}
                      animate={{ height: `${val}%` }}
                      transition={{ delay: i * 0.1, duration: 0.8 }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-[#94a3b8]">
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => <span key={d}>{d}</span>)}
                </div>
              </motion.div>

              {/* Recent flagged */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="p-6 stat-card rounded-3xl"
              >
                <h3 className="text-lg font-bold mb-4 text-red-400">⚠️ Recent Flagged</h3>
                <div className="space-y-3">
                  {["Post #4532 – Self‑harm...", "User SpamBot99", "Comment #1234"].map((item, i) => (
                    <div key={i} className="p-3 bg-black/30 rounded-lg text-sm text-[#94a3b8] border border-red-500/10">
                      {item}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => navigate("/admin/moderation")}
                  className="mt-4 text-amber-400 text-sm font-semibold hover:underline cursor-pointer"
                >
                  View all flagged →
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
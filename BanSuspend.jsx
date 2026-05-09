import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const BanSuspend = () => {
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

  // Active item from URL
  const activeItem = sidebarItems.find(item => location.pathname === item.path);

  // Dummy users data
  const [users] = useState([
    { id: 1, name: "CalmRiver23", role: "Student", status: "Active" },
    { id: 2, name: "SpamBot101", role: "Member", status: "Flagged" },
    { id: 3, name: "SilentSeeker", role: "Student", status: "Active" },
    { id: 4, name: "UrbanZen", role: "Professional", status: "Verified" },
  ]);

  const [banList, setBanList] = useState(["SpamBot101"]);
  const [suspendedList, setSuspendedList] = useState([]);

  const banUser = (name) => {
    if (!banList.includes(name)) setBanList([...banList, name]);
  };
  const unbanUser = (name) => setBanList(banList.filter(u => u !== name));
  const suspendUser = (name) => {
    if (!suspendedList.includes(name)) setSuspendedList([...suspendedList, name]);
  };
  const unsuspendUser = (name) => setSuspendedList(suspendedList.filter(u => u !== name));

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
        .gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .gold-focus:focus {
          border-color: rgba(245,158,11,0.6);
          box-shadow: 0 0 15px rgba(245,158,11,0.15);
        }
      `}</style>

      {/* Ambient orbs – gold & deep purple */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-amber-500 rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, 30, 0], y: [0, 15, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600 rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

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
            <h1 className="text-3xl font-extrabold text-white">
              {/* Animated heading */}
              <motion.span
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                className="gradient-text"
              >
                {"Ban / Suspend Users".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                    className="inline-block"
                    style={char === " " ? { width: "0.3em" } : {}}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.span>
            </h1>
            <p className="text-sm text-[#94a3b8] mt-1">Manage user restrictions</p>
          </div>
          <div className="flex items-center gap-5">
            <input
              type="text"
              placeholder="Search users..."
              className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none gold-focus transition w-56"
            />
            <div className="relative cursor-pointer">
              <span className="text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full text-[10px] flex items-center justify-center font-bold text-black">3</span>
            </div>
          </div>
        </header>

        {/* Scrollable user list */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-4xl mx-auto space-y-4">
            {users.map(user => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                className="stat-card p-5 rounded-2xl flex justify-between items-center"
              >
                <div>
                  <h3 className="font-bold">{user.name}</h3>
                  <p className="text-xs text-[#94a3b8]">
                    {user.role} • Status: {user.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  {banList.includes(user.name) ? (
                    <button
                      onClick={() => unbanUser(user.name)}
                      className="px-4 py-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl text-sm font-semibold hover:bg-green-500/20 transition cursor-pointer"
                    >
                      Unban
                    </button>
                  ) : suspendedList.includes(user.name) ? (
                    <button
                      onClick={() => unsuspendUser(user.name)}
                      className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-xl text-sm font-semibold hover:bg-amber-500/20 transition cursor-pointer"
                    >
                      Unsuspend
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => banUser(user.name)}
                        className="px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-sm font-semibold hover:bg-red-500/20 transition cursor-pointer"
                      >
                        Ban
                      </button>
                      <button
                        onClick={() => suspendUser(user.name)}
                        className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-xl text-sm font-semibold hover:bg-amber-500/20 transition cursor-pointer"
                      >
                        Suspend 7d
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Currently Banned / Suspended summary */}
            {(banList.length > 0 || suspendedList.length > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 stat-card rounded-2xl border border-red-500/20"
              >
                <h3 className="font-bold text-red-400 mb-3">Restricted Users</h3>
                {banList.length > 0 && (
                  <div className="mb-3">
                    <p className="text-sm text-red-300 mb-1">Banned:</p>
                    <ul className="text-sm text-[#94a3b8] space-y-1">
                      {banList.map(name => (
                        <li key={name} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full" /> {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {suspendedList.length > 0 && (
                  <div>
                    <p className="text-sm text-amber-300 mb-1">Suspended:</p>
                    <ul className="text-sm text-[#94a3b8] space-y-1">
                      {suspendedList.map(name => (
                        <li key={name} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" /> {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BanSuspend;
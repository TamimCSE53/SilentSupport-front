import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState(true);

  // Password change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Email change with verification
  const [currentEmail, setCurrentEmail] = useState("calm@example.com");
  const [newEmail, setNewEmail] = useState("");
  const [emailVerificationCode, setEmailVerificationCode] = useState("");
  const [emailStage, setEmailStage] = useState("idle");

  // Profile photo
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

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
    { name: "Settings", icon: "⚙️", path: "/settings" },
    { name: "Notifications", icon: "🔔", path: "/notifications" },
    { name: "Dashboard", icon: "📋", path: "/dashboard" },
    { name: "Profile", icon: "👤", path: "/profile" },
    { name: "Chat", icon: "💬", path: "/chat" },
    { name: "About", icon: "ℹ️", path: "/about" },
    { name: "Terms", icon: "📜", path: "/terms" },
  ];

  // Determine active item from URL
  const activeItem = menuItems.find(item => location.pathname === item.path);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRequestEmailChange = () => {
    if (!newEmail.trim()) return;
    setEmailStage("codeSent");
  };

  const handleVerifyEmailCode = () => {
    if (emailVerificationCode.trim()) {
      setCurrentEmail(newEmail);
      setNewEmail("");
      setEmailVerificationCode("");
      setEmailStage("idle");
    }
  };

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
        <header className="flex justify-between items-center px-10 py-4 border-b border-[rgba(255,255,255,0.06)]">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search settings..."
              className="w-80 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition"
            />
          </div>
          <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2">
            <div className="w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center text-xs font-bold text-black">CA</div>
            <span className="text-sm font-semibold">CalmRiver23</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              {/* Animated heading */}
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                className="text-4xl font-extrabold gradient-text"
              >
                {"Settings".split("").map((char, i) => (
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
              <p className="text-[#94a3b8] mt-2">Manage your account preferences</p>
            </motion.div>

            <div className="space-y-6">
              {/* Profile section with photo upload */}
              <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md">
                <h3 className="text-xl font-bold mb-4">Profile</h3>
                <div className="flex items-center gap-6 mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#818cf8] to-[#6366f1] rounded-2xl flex items-center justify-center overflow-hidden">
                      {photoPreview ? (
                        <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-3xl font-extrabold text-black">CR</span>
                      )}
                    </div>
                    <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition transform shadow-lg shadow-purple-500/20">
                      <span className="text-white text-sm">📷</span>
                      <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                    </label>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">CalmRiver23</p>
                    <p className="text-[#94a3b8] text-sm">Student</p>
                    <button className="mt-1 text-[#818cf8] text-sm font-semibold link-underline cursor-pointer">
                      Change pseudonym
                    </button>
                  </div>
                </div>
              </div>

              {/* Change Email section with verification */}
              <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md">
                <h3 className="text-xl font-bold mb-4">Change Email</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Current Email</label>
                    <input type="email" value={currentEmail} disabled className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white/60 outline-none" />
                  </div>

                  {emailStage === "idle" && (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">New Email</label>
                        <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="Enter new email address" className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition" />
                      </div>
                      <button onClick={handleRequestEmailChange} disabled={!newEmail.trim()} className="px-6 py-2.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition cursor-pointer relative overflow-hidden shimmer disabled:opacity-40 disabled:cursor-not-allowed">
                        Send Verification Code
                      </button>
                    </>
                  )}

                  {emailStage === "codeSent" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4">
                      <div className="bg-[rgba(129,140,248,0.05)] border border-[rgba(129,140,248,0.15)] rounded-xl p-4 text-sm text-[#94a3b8]">
                        A verification code has been sent to <strong className="text-white">{newEmail}</strong>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Verification Code</label>
                        <input type="text" value={emailVerificationCode} onChange={(e) => setEmailVerificationCode(e.target.value)} placeholder="Enter 6‑digit code" className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition" />
                      </div>
                      <div className="flex gap-3">
                        <button onClick={handleVerifyEmailCode} disabled={!emailVerificationCode.trim()} className="px-6 py-2.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition cursor-pointer relative overflow-hidden shimmer disabled:opacity-40 disabled:cursor-not-allowed">
                          Verify & Update Email
                        </button>
                        <button onClick={() => { setEmailStage("idle"); setEmailVerificationCode(""); }} className="px-6 py-2.5 border border-[rgba(255,255,255,0.08)] rounded-xl text-[#94a3b8] hover:text-white transition cursor-pointer">
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Notifications section */}
              <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md">
                <h3 className="text-xl font-bold mb-4">Notifications</h3>
                <div className="flex items-center justify-between py-2">
                  <span>Email notifications</span>
                  <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} className="accent-[#818cf8] w-5 h-5 cursor-pointer" />
                </div>
              </div>

              {/* Change Password section */}
              <div className="p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md">
                <h3 className="text-xl font-bold mb-4">Change Password</h3>
                <div className="space-y-4">
                  <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Current password" className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition" />
                  <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="New password" className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition" />
                  <button className="px-6 py-3 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition cursor-pointer relative overflow-hidden shimmer">
                    Update Password
                  </button>
                </div>
              </div>

              {/* Danger zone */}
              <div className="p-6 border border-[rgba(248,113,113,0.3)] rounded-3xl bg-[rgba(248,113,113,0.05)]">
                <h3 className="text-xl font-bold text-[#f87171] mb-4">Danger Zone</h3>
                <p className="text-[#94a3b8] mb-4">Once you delete your account, there is no going back.</p>
                <button className="px-6 py-3 border border-[rgba(248,113,113,0.4)] text-[#f87171] font-semibold rounded-xl hover:bg-[rgba(248,113,113,0.1)] transition cursor-pointer">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
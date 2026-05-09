import React, { useState } from "react";
import { motion } from "framer-motion";

const Profile = () => {
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [activeTab, setActiveTab] = useState("posts");

  const user = {
    pseudonym: "CalmRiver23",
    role: "Student",
    joined: "June 2025",
    email: "calm@example.com",
    postsCount: 12,
    commentsCount: 9,
    supportReceived: 48,
    currentMood: "Neutral",
    sessionsBooked: 3,
  };

  const userPosts = [
    { id: 1, text: "Feeling better after talking to a friend.", time: "1 day ago", likes: 15, tag: "Relationships", comments: 2 },
    { id: 2, text: "Grateful for this community.", time: "3 days ago", likes: 42, tag: "Self-Esteem", comments: 5 },
    { id: 3, text: "Struggling with finals, but one day at a time.", time: "1 week ago", likes: 8, tag: "Academic Stress", comments: 1 },
  ];

  const userComments = [
    { id: 1, text: "You're doing great! Keep going.", onPost: "CalmRiver23's post", time: "2 hours ago" },
    { id: 2, text: "I feel the same way. Thanks for sharing.", onPost: "SilentSeeker's post", time: "1 day ago" },
  ];

  const moodEntries = [
    { day: "Mon", mood: "😊" },
    { day: "Tue", mood: "😊" },
    { day: "Wed", mood: "😐" },
    { day: "Thu", mood: "😣" },
    { day: "Fri", mood: "😢" },
    { day: "Sat", mood: "😊" },
    { day: "Sun", mood: "😊" },
  ];

  const sessions = [
    { id: 1, professional: "Dr. Emily Rodriguez", date: "2026-05-10", type: "Virtual", status: "Upcoming" },
    { id: 2, professional: "Dr. James Chen", date: "2026-04-28", type: "In-Person", status: "Completed" },
    { id: 3, professional: "Dr. Sarah Mitchell", date: "2026-04-15", type: "Virtual", status: "Completed" },
  ];

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { key: "posts", label: "Posts", count: userPosts.length },
    { key: "comments", label: "Comments", count: userComments.length },
    { key: "moods", label: "Moods", count: moodEntries.length },
    { key: "sessions", label: "Sessions", count: user.sessionsBooked },
  ];

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-['Comfortaa'] relative overflow-hidden">
      {/* Font + custom animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;500;600;700&display=swap');
        .gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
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

      {/* ====== ANIMATED BRAND TITLE (top left) ====== */}
      <div className="fixed top-0 left-0 z-50 p-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          className="text-2xl font-bold"
        >
          {"Silent".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
          {"Support".split("").map((char, i) => (
            <motion.span
              key={i + "S"}
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              className="inline-block text-[#818cf8] font-light"
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Main content */}
      <div className="pt-20 px-4 pb-10 max-w-4xl mx-auto">
        {/* Profile header card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border mb-8"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar with upload */}
            <div className="relative">
              <div className="w-28 h-28 bg-gradient-to-br from-[#818cf8] to-[#6366f1] rounded-3xl flex items-center justify-center overflow-hidden">
                {photoPreview ? (
                  <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl font-extrabold text-black">CR</span>
                )}
              </div>
              <label className="absolute -bottom-2 -right-2 w-9 h-9 bg-[#818cf8] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition transform shadow-lg shadow-purple-500/20">
                <span className="text-white text-base">📷</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-3xl font-extrabold gradient-text">{user.pseudonym}</h1>
              <p className="text-[#94a3b8] mt-1">{user.role} • Joined {user.joined}</p>
              <p className="text-[#94a3b8] text-sm mt-1">{user.email}</p>

              <div className="flex gap-4 mt-4 justify-center sm:justify-start flex-wrap">
                <div className="text-center px-3 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-2xl">
                  <p className="text-lg font-bold">{user.postsCount}</p>
                  <p className="text-xs text-[#94a3b8]">Posts</p>
                </div>
                <div className="text-center px-3 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-2xl">
                  <p className="text-lg font-bold">{user.commentsCount}</p>
                  <p className="text-xs text-[#94a3b8]">Comments</p>
                </div>
                <div className="text-center px-3 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-2xl">
                  <p className="text-lg font-bold">{user.supportReceived}</p>
                  <p className="text-xs text-[#94a3b8]">Support</p>
                </div>
                <div className="text-center px-3 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-2xl">
                  <p className="text-lg font-bold">😐</p>
                  <p className="text-xs text-[#94a3b8]">Mood</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tab navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                activeTab === tab.key
                  ? "bg-[#818cf8] text-white shadow-lg shadow-purple-500/20"
                  : "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.05)]"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Tab content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "posts" && (
            <div className="space-y-4">
              {userPosts.map(p => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-bold bg-[#818cf8]/10 text-[#818cf8] px-3 py-1 rounded-full">{p.tag}</span>
                    <span className="text-xs text-[#94a3b8]">{p.time}</span>
                  </div>
                  <p className="text-[#94a3b8] mb-4">{p.text}</p>
                  <div className="flex justify-between items-center text-sm text-[#94a3b8]">
                    <span>🤍 {p.likes}</span>
                    <span>💬 {p.comments} comments</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "comments" && (
            <div className="space-y-4">
              {userComments.map(c => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-2xl backdrop-blur-md"
                >
                  <p className="text-[#94a3b8]">“{c.text}”</p>
                  <p className="text-xs text-[#94a3b8] mt-2">On {c.onPost} • {c.time}</p>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "moods" && (
            <div className="grid grid-cols-7 gap-2">
              {moodEntries.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-3 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl text-center backdrop-blur-md"
                >
                  <p className="text-2xl">{entry.mood}</p>
                  <p className="text-xs text-[#94a3b8] mt-1">{entry.day}</p>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "sessions" && (
            <div className="space-y-4">
              {sessions.map(s => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-2xl backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-semibold">{s.professional}</h3>
                    <p className="text-sm text-[#94a3b8]">{s.type} • {s.date}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full self-start sm:self-center ${
                    s.status === "Upcoming" ? "bg-blue-500/20 text-blue-400" : "bg-green-500/20 text-green-400"
                  }`}>
                    {s.status}
                  </span>
                </motion.div>
              ))}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition cursor-pointer relative overflow-hidden shimmer"
              >
                Book a New Session
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
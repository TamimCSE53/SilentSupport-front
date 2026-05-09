import React, { useState } from "react";
import { motion } from "framer-motion";

const SavedPosts = () => {
  // Header search (for consistency)
  const [search, setSearch] = useState("");

  // Dummy saved posts data
  const [savedPosts, setSavedPosts] = useState([
    {
      id: 1,
      text: "Mindfulness reminder – take a deep breath. You are doing great.",
      author: "SteadyStep",
      time: "3d ago",
      category: "Self-Esteem",
    },
    {
      id: 2,
      text: "Coping strategies for anxiety: grounding exercises, 4-7-8 breathing, and journaling.",
      author: "SilentSeeker",
      time: "1 week ago",
      category: "Anxiety",
    },
    {
      id: 3,
      text: "How I set boundaries with my parents – a step by step guide that worked for me.",
      author: "UrbanZen",
      time: "2 weeks ago",
      category: "Relationships",
    },
    {
      id: 4,
      text: "The Pomodoro technique saved my semester. Here's how I use it for focus.",
      author: "BraveSoul",
      time: "3 weeks ago",
      category: "Academic Stress",
    },
    {
      id: 5,
      text: "Gratitude journaling every morning has honestly changed my outlook on life.",
      author: "CalmRiver23",
      time: "1 month ago",
      category: "Self-Esteem",
    },
    {
      id: 6,
      text: "Dealing with loneliness in college – practical steps that helped me reconnect.",
      author: "SilentSeeker",
      time: "1 month ago",
      category: "Relationships",
    },
  ]);

  // Remove a post from saved list
  const handleUnsave = (id) => {
    setSavedPosts((prev) => prev.filter((p) => p.id !== id));
  };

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

      {/* ====== TOP BAR (brand + profile) ====== */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#03040b]/60 border-b border-[rgba(255,255,255,0.06)] px-6 py-4 flex justify-between items-center">
        {/* Brand (animated letters) */}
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

        {/* Profile badge */}
        <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2">
          <div className="w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center text-xs font-bold text-black">
            CR
          </div>
          <span className="text-sm font-semibold">CalmRiver23</span>
        </div>
      </header>

      {/* ====== PAGE CONTENT ====== */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Animated heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
            className="text-4xl font-extrabold gradient-text"
          >
            {"Saved Posts".split("").map((char, i) => (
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
          <p className="text-[#94a3b8] mt-2">
            Your personal collection of helpful posts
          </p>
        </motion.div>

        {/* Saved posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
            >
              {/* Category badge */}
              <span className="text-xs font-bold bg-[#818cf8]/10 text-[#818cf8] px-3 py-1 rounded-full">
                {post.category}
              </span>

              {/* Post text */}
              <p className="text-[#94a3b8] mt-4 mb-4 leading-relaxed">
                {post.text}
              </p>

              {/* Author & time */}
              <div className="flex justify-between items-center text-xs text-[#94a3b8] mb-4">
                <span>{post.author}</span>
                <span>{post.time}</span>
              </div>

              {/* Unsave button */}
              <button
                onClick={() => handleUnsave(post.id)}
                className="text-[#818cf8] text-sm font-semibold hover:text-white transition cursor-pointer"
              >
                Unsave
              </button>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {savedPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-4xl mb-4">📌</p>
            <p className="text-[#94a3b8] text-lg">No saved posts yet.</p>
            <p className="text-[#94a3b8] text-sm mt-2">
              Start saving posts you find helpful!
            </p>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default SavedPosts;
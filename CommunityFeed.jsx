import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const CommunityFeed = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTag, setSelectedTag] = useState("All");
  const [search, setSearch] = useState("");
  const [expandedPost, setExpandedPost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentTexts, setCommentTexts] = useState({});

  // Complete sidebar menu with all routes (same as ChatSupport)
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

  const filters = [
    "All", "Anxiety", "Academic Stress", "Relationships",
    "Family", "Self-Esteem", "Trauma", "Depression"
  ];

  useEffect(() => {
    setTimeout(() => {
      setPosts([
        {
          id: 1, name: "CalmRiver23", role: "Student", initial: "CR", time: "2 hours ago",
          text: "Finals week is overwhelming me...", tag: "Academic Stress", likes: 23, hasLiked: false,
          comments: [{ id: 101, user: "SteadyStep", text: "Try the Pomodoro technique!" }]
        },
        {
          id: 2, name: "SilentSeeker", role: "Member", initial: "SS", time: "5 hours ago",
          text: "Just a reminder that it's okay to not be okay today. 💙", tag: "Anxiety", likes: 45, hasLiked: false, comments: []
        },
        {
          id: 3, name: "BraveSoul", role: "Student", initial: "BS", time: "12 hours ago",
          text: "Reached out to a counselor today. Proud of myself.", tag: "Self-Esteem", likes: 89, hasLiked: true, comments: []
        },
        {
          id: 4, name: "UrbanZen", role: "Member", initial: "UZ", time: "2 days ago",
          text: "Had a long talk with my parents... set some boundaries.", tag: "Family", likes: 31, hasLiked: false,
          comments: [{ id: 102, user: "BraveSoul", text: "That's huge! Boundaries are self‑care." }]
        },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const handleLike = (id) => {
    setPosts(prevPosts =>
      prevPosts.map(p =>
        p.id === id ? { ...p, likes: p.hasLiked ? p.likes - 1 : p.likes + 1, hasLiked: !p.hasLiked } : p
      )
    );
  };

  const handleAddComment = (postId) => {
    const text = (commentTexts[postId] || "").trim();
    if (!text) return;
    setPosts(prevPosts =>
      prevPosts.map(p =>
        p.id === postId ? { ...p, comments: [...p.comments, { id: Date.now(), user: "You", text }] } : p
      )
    );
    setCommentTexts(prev => ({ ...prev, [postId]: "" }));
  };

  const handleCommentChange = (postId, value) => {
    setCommentTexts(prev => ({ ...prev, [postId]: value }));
  };

  // Determine active tab based on current URL path
  const activeItem = menuItems.find(item => location.pathname === item.path);

  const filteredPosts = posts.filter(p =>
    (selectedTag === "All" || p.tag === selectedTag) &&
    p.text.toLowerCase().includes(search.toLowerCase())
  );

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

      {/* ======== MAIN CONTENT ======== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center px-10 py-4 border-b border-[rgba(255,255,255,0.06)]">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search community..."
              className="w-80 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition"
            />
          </div>
          <div className="flex items-center gap-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2">
            <div className="w-8 h-8 bg-[#818cf8] rounded-full flex items-center justify-center text-xs font-bold text-black">CA</div>
            <span className="text-sm font-semibold">CalmRiver23</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-extrabold gradient-text">Community Feed</h1>
                <p className="text-[#94a3b8] mt-1">A safe space for {filteredPosts.length} reflections</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/create-post")}
                className="px-6 py-3 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl cursor-pointer relative overflow-hidden shimmer shadow-lg shadow-blue-500/20"
              >
                + New Expression
              </motion.button>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setSelectedTag(f)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                    selectedTag === f
                      ? "bg-[#818cf8] text-white shadow-lg shadow-purple-500/20"
                      : "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.05)]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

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
                <AnimatePresence mode="popLayout">
                  {filteredPosts.map(post => (
                    <motion.div
                      layout
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#818cf8] to-[#2563eb] rounded-xl flex items-center justify-center font-extrabold text-black">
                          {post.initial}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold">{post.name}</h3>
                          <p className="text-xs text-[#94a3b8]">{post.role} • {post.time}</p>
                        </div>
                        <span className="text-xs font-bold bg-[#818cf8]/10 text-[#818cf8] px-3 py-1 rounded-full">{post.tag}</span>
                      </div>
                      <p className="text-[#94a3b8] mb-5 leading-relaxed">{post.text}</p>

                      {/* LIKE & COMMENT buttons */}
                      <div className="flex justify-between items-center border-t border-[rgba(255,255,255,0.06)] pt-4">
                        <div className="flex gap-4">
                          <button
                            onClick={() => handleLike(post.id)}
                            className={`relative z-10 flex items-center gap-1 font-semibold cursor-pointer transition ${
                              post.hasLiked ? "text-red-400" : "text-[#94a3b8] hover:text-white"
                            }`}
                          >
                            {post.hasLiked ? "❤️" : "🤍"} {post.likes}
                          </button>
                          <button
                            onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                            className="relative z-10 flex items-center gap-1 text-[#94a3b8] hover:text-white cursor-pointer transition"
                          >
                            💬 {post.comments.length}
                          </button>
                        </div>
                        <button className="relative z-10 px-4 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-lg text-sm font-semibold hover:bg-[rgba(255,255,255,0.05)] transition cursor-pointer">
                          Send Support
                        </button>
                      </div>

                      {/* Comment section */}
                      <AnimatePresence>
                        {expandedPost === post.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.06)] space-y-3"
                          >
                            {post.comments.map(c => (
                              <div key={c.id} className="bg-black/20 p-3 rounded-lg text-sm">
                                <span className="text-[#818cf8] font-bold mr-2">{c.user}</span>
                                {c.text}
                              </div>
                            ))}
                            <div className="flex gap-2">
                              <input
                                value={commentTexts[post.id] || ""}
                                onChange={(e) => handleCommentChange(post.id, e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    handleAddComment(post.id);
                                  }
                                }}
                                placeholder="Write a reply..."
                                className="flex-1 bg-black/40 border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#818cf8] text-white"
                              />
                              <button
                                onClick={() => handleAddComment(post.id)}
                                className="px-4 py-2 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white rounded-lg text-sm font-bold cursor-pointer hover:shadow-lg hover:shadow-blue-500/30 transition"
                              >
                                Post
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CommunityFeed;
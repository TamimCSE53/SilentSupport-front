import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const MyPosts = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [expandedPost, setExpandedPost] = useState(null);
  const [posts, setPosts] = useState([
    { id: 1, text: "Finals week is overwhelming me.", time: "2 hours ago", tag: "Academic Stress", likes: 12, isLiked: false, comments: [{ id: 101, user: "You", text: "Try breathing exercises" }] },
    { id: 2, text: "Anxiety hitting hard today.", time: "5 hours ago", tag: "Anxiety", likes: 5, isLiked: false, comments: [] },
    { id: 3, text: "Had a great therapy session today!", time: "1 day ago", tag: "Self-Esteem", likes: 20, isLiked: false, comments: [] },
    { id: 4, text: "Struggling with loneliness lately.", time: "2 days ago", tag: "Relationships", likes: 8, isLiked: false, comments: [] },
    { id: 5, text: "Feeling grateful for my support network.", time: "3 days ago", tag: "Self-Esteem", likes: 15, isLiked: false, comments: [] },
  ]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newContent, setNewContent] = useState("");
  const [newTag, setNewTag] = useState("Academic Stress");
  const [commentTexts, setCommentTexts] = useState({});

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

  const tags = ["Anxiety", "Academic Stress", "Relationships", "Family Issues", "Other"];
  const filterTags = ["All", ...new Set(posts.map(p => p.tag))];

  const handleLike = (id) => setPosts(posts.map(p => p.id === id ? { ...p, likes: p.isLiked ? p.likes - 1 : p.likes + 1, isLiked: !p.isLiked } : p));
  const handleDelete = (id) => { if (window.confirm("Delete this post?")) setPosts(posts.filter(p => p.id !== id)); };
  const startEdit = (post) => { setEditId(post.id); setEditText(post.text); };
  const saveEdit = () => { setPosts(posts.map(p => p.id === editId ? { ...p, text: editText } : p)); setEditId(null); };

  const handleAddComment = (postId) => {
    const text = (commentTexts[postId] || "").trim();
    if (!text) return;
    setPosts(posts.map(p => p.id === postId ? { ...p, comments: [...p.comments, { id: Date.now(), user: "You", text }] } : p));
    setCommentTexts(prev => ({ ...prev, [postId]: "" }));
  };

  const handleCommentChange = (postId, value) => {
    setCommentTexts(prev => ({ ...prev, [postId]: value }));
  };

  const handleCreate = () => {
    if (!newContent.trim()) return;
    setPosts([{ id: Date.now(), text: newContent, time: "Just now", tag: newTag, likes: 0, isLiked: false, comments: [] }, ...posts]);
    setShowModal(false);
    setNewContent("");
  };

  const filteredPosts = posts.filter(post =>
    (selectedTag === "All" || post.tag === selectedTag) &&
    post.text.toLowerCase().includes(search.toLowerCase())
  );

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
              placeholder="Search your posts..."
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
            <div className="flex justify-between items-center mb-6">
              <div>
                {/* Animated heading "My Posts" */}
                <motion.h1
                  initial="hidden"
                  animate="visible"
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                  className="text-4xl font-extrabold gradient-text"
                >
                  {"My Posts".split("").map((char, i) => (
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
                <p className="text-[#94a3b8] mt-1">Reflect, edit, and engage with your journey.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl cursor-pointer relative overflow-hidden shimmer shadow-lg shadow-blue-500/20"
              >
                + New Reflection
              </motion.button>
            </div>

            {/* Tag filters */}
            <div className="flex flex-wrap gap-2 mb-8">
              {filterTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                    selectedTag === tag
                      ? "bg-[#818cf8] text-white shadow-lg shadow-purple-500/20"
                      : "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.05)]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence>
                {filteredPosts.map(post => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border"
                  >
                    {editId === post.id ? (
                      <div>
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl p-3 text-white outline-none resize-none"
                          rows={3}
                        />
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={saveEdit}
                            className="px-4 py-2 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white rounded-lg text-sm font-bold cursor-pointer hover:shadow-lg hover:shadow-blue-500/30 transition"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditId(null)}
                            className="px-4 py-2 border border-[rgba(255,255,255,0.08)] rounded-lg text-sm text-[#94a3b8] hover:text-white transition cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-xs font-bold bg-[#818cf8]/10 text-[#818cf8] px-3 py-1 rounded-full">{post.tag}</span>
                          <span className="text-xs text-[#94a3b8]">{post.time}</span>
                        </div>
                        <p className="text-[#94a3b8] mb-4">{post.text}</p>
                        <div className="flex justify-between items-center border-t border-[rgba(255,255,255,0.06)] pt-4">
                          <div className="flex gap-4">
                            <button
                              onClick={() => handleLike(post.id)}
                              className={`relative z-10 text-sm flex items-center gap-1 cursor-pointer transition ${
                                post.isLiked ? "text-red-400" : "text-[#94a3b8] hover:text-white"
                              }`}
                            >
                              {post.isLiked ? "❤️" : "🤍"} {post.likes}
                            </button>
                            <button
                              onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                              className="relative z-10 text-[#94a3b8] hover:text-white text-sm cursor-pointer flex items-center gap-1"
                            >
                              💬 {post.comments.length}
                            </button>
                          </div>
                          <div className="flex gap-3">
                            <button onClick={() => startEdit(post)} className="text-[#94a3b8] hover:text-white text-sm cursor-pointer">✏️</button>
                            <button onClick={() => handleDelete(post.id)} className="text-[#94a3b8] hover:text-red-400 text-sm cursor-pointer">🗑️</button>
                          </div>
                        </div>
                        <AnimatePresence>
                          {expandedPost === post.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden mt-4"
                            >
                              <div className="space-y-3 pt-4 border-t border-[rgba(255,255,255,0.06)]">
                                {post.comments.map(c => (
                                  <div key={c.id} className="bg-black/20 p-3 rounded-lg text-sm">
                                    <span className="text-[#818cf8] font-bold mr-2">{c.user}</span> {c.text}
                                  </div>
                                ))}
                                <div className="flex gap-2">
                                  <input
                                    value={commentTexts[post.id] || ""}
                                    onChange={(e) => handleCommentChange(post.id, e.target.value)}
                                    onKeyDown={(e) => { if (e.key === "Enter") handleAddComment(post.id); }}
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
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Create Post Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-[#03040b]/90 backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-3xl p-8 w-full max-w-lg mx-4">
                <h2 className="text-2xl font-bold mb-4">New Reflection</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-1">Category</label>
                    <select value={newTag} onChange={(e) => setNewTag(e.target.value)} className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition cursor-pointer">
                      {tags.map(t => <option key={t} className="bg-[#1a1a2e] text-white">{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-1">Content</label>
                    <textarea value={newContent} onChange={(e) => setNewContent(e.target.value)} rows={5} className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] transition resize-none" placeholder="Share your thoughts..." />
                  </div>
                  <div className="flex gap-3 justify-end">
                    <button onClick={() => setShowModal(false)} className="px-6 py-3 border border-[rgba(255,255,255,0.08)] rounded-xl text-[#94a3b8] hover:text-white transition cursor-pointer">Cancel</button>
                    <motion.button whileHover={{ scale: 1.02 }} onClick={handleCreate} disabled={!newContent.trim()} className="px-6 py-3 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl disabled:opacity-40 cursor-pointer shadow-lg shadow-blue-500/20 relative overflow-hidden shimmer">
                      Publish
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default MyPosts;
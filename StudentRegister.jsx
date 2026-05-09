import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../api";

const StudentRegister = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (!agreed) {
      setError("You must agree to the Terms of Service and Privacy Policy");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/register/student", { email, password });
      // Navigate to verification page – passing the email
      navigate("/verify-code", { state: { email: data.email } });
    } catch (err) {
      const message = err.response?.data?.error || "Registration failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-['Comfortaa'] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Font + custom animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;500;600;700&display=swap');
        .gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .shimmer::after {
          content: ''; position: absolute; top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: skewX(-20deg); animation: shimmer 3s infinite;
        }
        @keyframes shimmer { 0% { left: -100%; } 30% { left: 150%; } 100% { left: 150%; } }
        .link-underline { position: relative; text-shadow: 0 0 8px rgba(255,255,255,0.15); }
        .link-underline::after {
          content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px;
          background: #ffffff; box-shadow: 0 0 6px rgba(255,255,255,0.4);
          transition: width 0.3s ease;
        }
        .link-underline:hover::after { width: 100%; }
      `}</style>

      {/* Floating orbs */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#818cf8] rounded-full opacity-10"
          style={{ filter: 'blur(130px)' }}
          animate={{ x: [0, 30, 0], y: [0, 15, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#a855f7] rounded-full opacity-10"
          style={{ filter: 'blur(120px)' }}
          animate={{ x: [0, -40, 0], y: [0, -20, 0], scale: [1, 1.18, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-lg bg-[#03040b]/80 backdrop-blur-2xl border border-[rgba(255,255,255,0.08)] rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="px-4 py-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full text-xs font-bold text-[#818cf8] tracking-widest"
          >
            ANONYMOUS REGISTRATION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-3xl font-extrabold mt-4"
          >
            Student Account
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-[#94a3b8] mt-2"
          >
            Your identity is protected. No real names required.
          </motion.p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-sm text-red-400 text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Email</label>
            <input
              type="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
              placeholder="your@email.com"
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"} required
                value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 pr-12 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white transition cursor-pointer"
              >
                {showPass ? "🔒" : "👁"}
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="flex items-center gap-3">
            <input type="checkbox" id="terms" checked={agreed} onChange={() => setAgreed(!agreed)}
              className="accent-[#818cf8] w-5 h-5 cursor-pointer" />
            <label htmlFor="terms" className="text-sm text-[#94a3b8] cursor-pointer">
              I agree to the{" "}
              <span className="text-[#818cf8] cursor-pointer link-underline">Terms of Service</span>{" "}
              &{" "}
              <span className="text-[#818cf8] cursor-pointer link-underline">Privacy Policy</span>
            </label>
          </motion.div>

          <motion.button type="submit"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            disabled={!agreed || loading}
            className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition relative overflow-hidden shimmer cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "Registering..." : "Create Anonymous Account"}
          </motion.button>
        </form>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="text-center text-[#94a3b8] mt-6">
          Already have an account?{" "}
          <span className="text-[#818cf8] cursor-pointer link-underline" onClick={() => navigate("/login")}>Login</span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default StudentRegister;
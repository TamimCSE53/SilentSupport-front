import React, { useState } from "react";
import { motion } from "framer-motion";

const AdminLogin = () => {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-white font-['Inter'] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Admin theme custom styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        .login-card {
          background: rgba(20,20,22,0.75);
          backdrop-filter: blur(30px);
          border: 1px solid rgba(245,158,11,0.15);
        }
        .gold-glow {
          box-shadow: 0 0 20px rgba(245,158,11,0.15);
        }
        .gold-focus:focus {
          border-color: rgba(245,158,11,0.6);
          box-shadow: 0 0 15px rgba(245,158,11,0.15);
        }
        .shimmer::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245,158,11,0.15), transparent);
          transform: skewX(-20deg);
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer {
          0% { left: -100%; }
          30% { left: 150%; }
          100% { left: 150%; }
        }
      `}</style>

      {/* Ambient orbs – gold & deep purple */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-amber-500 rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, 30, 0], y: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-purple-600 rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

      {/* Login card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md login-card rounded-3xl p-8 gold-glow"
      >
        <div className="text-center mb-8">
          {/* Admin badge */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-bold text-amber-400 tracking-widest uppercase"
          >
            ADMIN PORTAL
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-extrabold mt-4"
          >
            Admin Login
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#94a3b8] mt-2"
          >
            Restricted access
          </motion.p>
        </div>

        <form className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">
              Email
            </label>
            <input
              type="email"
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition gold-focus"
              placeholder="admin@silentsupport.com"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 pr-12 text-white outline-none transition gold-focus"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white cursor-pointer"
              >
                {showPass ? "🔒" : "👁"}
              </button>
            </div>
          </motion.div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold rounded-xl cursor-pointer relative overflow-hidden shimmer shadow-lg shadow-amber-500/20"
          >
            LOGIN
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
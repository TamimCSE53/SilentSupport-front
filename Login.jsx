import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState(null); // null, 'user', 'admin'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBack = () => {
    setSelectedRole(null);
    setError("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      // After successful login, redirect based on role or go to dashboard
      navigate("/dashboard");   // or navigate("/feed") depending on your preference
    } catch (err) {
      const message = err.response?.data?.error || "Invalid email or password";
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
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: skewX(-20deg);
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer {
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
        .link-underline:hover::after {
          width: 100%;
        }
      `}</style>

      {/* Floating orbs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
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

      {/* ========== ROLE SELECTION CARDS ========== */}
      {selectedRole === null && (
        <div className="flex flex-col items-center justify-center w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="px-6 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full text-sm font-bold tracking-widest">
              <span className="text-white">Silent</span><span className="text-[#818cf8]">Support</span>
            </span>
            <h1 className="text-5xl font-extrabold mt-4 gradient-text">Welcome Back</h1>
            <p className="text-[#94a3b8] mt-2">Choose your login type</p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8 w-full">
            {/* User Login Card */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 70 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex-1 p-[2px] rounded-3xl bg-gradient-to-b from-[#3b82f6]/30 to-transparent"
            >
              <div className="h-full bg-[#03040b]/80 backdrop-blur-2xl rounded-3xl p-10 flex flex-col items-center text-center border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[rgba(129,140,248,0.5)] hover:shadow-[0_20px_40px_rgba(129,140,248,0.15)]">
                <span className="text-5xl mb-4">👤</span>
                <h3 className="text-3xl font-bold mb-4">User Login</h3>
                <p className="text-[#94a3b8] mb-8 min-h-[56px]">
                  Access your anonymous profile, community feed, and mood tracker.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05, letterSpacing: "1px" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedRole('user')}
                  className="w-full py-3.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-full shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition relative overflow-hidden shimmer cursor-pointer"
                >
                  Login as User
                </motion.button>
              </div>
            </motion.div>

            {/* Admin Login Card */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 70 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex-1 p-[2px] rounded-3xl bg-gradient-to-b from-[#a855f7]/30 to-transparent"
            >
              <div className="h-full bg-[#03040b]/80 backdrop-blur-2xl rounded-3xl p-10 flex flex-col items-center text-center border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[rgba(168,85,247,0.5)] hover:shadow-[0_20px_40px_rgba(168,85,247,0.15)]">
                <span className="text-5xl mb-4">🛡️</span>
                <h3 className="text-3xl font-bold mb-4">Admin Portal</h3>
                <p className="text-[#94a3b8] mb-8 min-h-[56px]">
                  Manage users, moderate content, and monitor crisis alerts.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05, letterSpacing: "1px" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedRole('admin')}
                  className="w-full py-3.5 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white font-bold rounded-full shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition relative overflow-hidden shimmer cursor-pointer"
                >
                  Login as Admin
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* ========== LOGIN FORM FOR SELECTED ROLE ========== */}
      {selectedRole && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-[#94a3b8] hover:text-white transition mb-6 cursor-pointer text-sm"
          >
            <span>←</span> Back
          </button>

          <div className="bg-[#03040b]/80 backdrop-blur-2xl border border-[rgba(255,255,255,0.08)] rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <span className="px-4 py-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full text-xs font-bold tracking-widest uppercase"
                style={{ color: selectedRole === 'admin' ? '#f87171' : '#818cf8' }}>
                {selectedRole === 'user' ? 'USER LOGIN' : 'ADMIN PORTAL'}
              </span>
              <h2 className="text-3xl font-extrabold mt-4">
                {selectedRole === 'user' ? 'Welcome Back' : 'Admin Access'}
              </h2>
              <p className="text-[#94a3b8] mt-2">
                {selectedRole === 'user'
                  ? 'Login to your private dashboard'
                  : 'Restricted area for administrators'}
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-sm text-red-400 text-center"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 pr-12 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white transition cursor-pointer"
                  >
                    {showPassword ? "🔒" : "👁"}
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-[#818cf8] w-4 h-4" />
                  <span className="text-[#94a3b8]">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-[#818cf8] cursor-pointer link-underline">
                  Forgot Password?
                </Link>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 font-bold rounded-xl cursor-pointer transition relative overflow-hidden shimmer text-white ${
                  selectedRole === 'user'
                    ? 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb] shadow-lg shadow-blue-500/20'
                    : 'bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] shadow-lg shadow-purple-500/20'
                } ${loading ? 'opacity-60 cursor-wait' : ''}`}
              >
                {loading ? 'Logging in...' : (selectedRole === 'user' ? 'LOGIN TO ACCOUNT' : 'LOGIN AS ADMIN')}
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#94a3b8]">
                New here?{" "}
                <Link to="/register" className="text-[#818cf8] cursor-pointer link-underline">
                  Join the Community
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Login;
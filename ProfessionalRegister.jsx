import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../api";

const ProfessionalRegister = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [title, setTitle] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [bio, setBio] = useState("");
  const [availableDays, setAvailableDays] = useState("");
  const [languages, setLanguages] = useState("");
  const [sessionType, setSessionType] = useState("Virtual");

  const [tags, setTags] = useState(["Psychology", "CBT"]);
  const [tagInput, setTagInput] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim() && !tags.includes(tagInput.trim())) {
      e.preventDefault();
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };
  const removeTag = (index) => setTags(tags.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!agreed) {
      setError("You must agree to the Terms of Service and Privacy Policy");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        email, password, title,
        experienceYears: Number(experienceYears),
        consultationFee, bio,
        specializations: tags,
        availableDays: availableDays ? availableDays.split(',').map(s => s.trim()) : [],
        languages: languages ? languages.split(',').map(s => s.trim()) : [],
        sessionType,
      };

      const { data } = await api.post("/auth/register/professional", payload);
      // Navigate to verification page – pass the email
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

      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#a855f7] rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, 40, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#818cf8] rounded-full opacity-10 blur-[130px]"
          animate={{ x: [0, -40, 0], y: [0, -20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl bg-[#03040b]/80 backdrop-blur-2xl border border-[rgba(255,255,255,0.08)] rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="px-4 py-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full text-xs font-bold text-[#c084fc] tracking-widest uppercase"
          >
            PROFESSIONAL VERIFICATION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-3xl font-extrabold mt-4"
          >
            Professional Registration
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-[#94a3b8] mt-2"
          >
            Build your specialized caregiver profile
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

        <form onSubmit={handleSubmit} className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
          {/* Name & Email row */}
          <div className="grid grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Full Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                placeholder="Dr. Emily Rodriguez" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                placeholder="dr@clinic.com" />
            </motion.div>
          </div>

          {/* Password row */}
          <div className="grid grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <input type={showPass ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 pr-12 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                  placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white transition cursor-pointer">
                  {showPass ? "🔒" : "👁"}
                </button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Confirm Password</label>
              <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                placeholder="••••••••" />
            </motion.div>
          </div>

          {/* Professional Title */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Professional Title</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
              placeholder="e.g. Licensed Therapist (LMFT)" />
          </motion.div>

          {/* Experience & Fee row */}
          <div className="grid grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Experience (years)</label>
              <input type="number" required value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                placeholder="8" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Consultation Fee</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-[#c084fc] font-bold">$</span>
                <input type="text" required value={consultationFee} onChange={(e) => setConsultationFee(e.target.value)}
                  className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl pl-8 pr-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)]"
                  placeholder="100/session" />
              </div>
            </motion.div>
          </div>

          {/* Specializations */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Specializations (Press Enter)</label>
            <div className="flex flex-wrap gap-2 p-3 bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl">
              <AnimatePresence>
                {tags.map((tag, i) => (
                  <motion.span key={tag} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="px-3 py-1 bg-[rgba(168,85,247,0.15)] text-[#c084fc] rounded-lg text-sm font-semibold flex items-center gap-2">
                    {tag}
                    <button type="button" onClick={() => removeTag(i)} className="text-xs font-bold cursor-pointer hover:text-white">&times;</button>
                  </motion.span>
                ))}
              </AnimatePresence>
              <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={addTag}
                className="bg-transparent outline-none text-white flex-1 min-w-[100px] text-sm"
                placeholder="Add specialization..." />
            </div>
          </motion.div>

          {/* Professional Bio */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Professional Bio</label>
            <textarea required value={bio} onChange={(e) => setBio(e.target.value)}
              className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] focus:bg-[rgba(129,140,248,0.05)] h-28 resize-none"
              placeholder="Describe your therapeutic philosophy..." />
          </motion.div>

          {/* Verification note */}
          <div className="bg-[rgba(168,85,247,0.05)] border border-[rgba(168,85,247,0.2)] rounded-xl p-4 flex items-center gap-3">
            <span className="text-[#c084fc] text-xl">✦</span>
            <span className="text-sm text-[#94a3b8]">Credentials will be verified by our board before account activation.</span>
          </div>

          {/* Terms checkbox */}
          <div className="flex items-center gap-3">
            <input type="checkbox" id="termsProf" checked={agreed} onChange={() => setAgreed(!agreed)}
              className="accent-[#a855f7] w-5 h-5 cursor-pointer" />
            <label htmlFor="termsProf" className="text-sm text-[#94a3b8] cursor-pointer">
              I agree to the{" "}
              <span className="text-[#c084fc] cursor-pointer link-underline">Terms of Service</span>{" "}
              &{" "}
              <span className="text-[#c084fc] cursor-pointer link-underline">Privacy Policy</span>
            </label>
          </div>

          {/* Submit button */}
          <motion.button type="submit"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            disabled={!agreed || loading}
            className="w-full py-4 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition relative overflow-hidden shimmer cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
            {loading ? "Registering..." : "Submit Registration"}
          </motion.button>
        </form>

        {/* Login link */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="text-center text-[#94a3b8] mt-6">
          Already have an account?{" "}
          <span className="text-[#818cf8] cursor-pointer link-underline" onClick={() => navigate("/login")}>Login instead</span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default ProfessionalRegister;
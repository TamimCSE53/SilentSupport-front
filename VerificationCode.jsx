import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

const VerificationCode = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
    // No redirect – page always shows
  }, [location]);

  const handleChange = (index, value) => {
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`).focus();
    }
  };

  const handleVerify = () => {
    // Just simulate verification and go to login
    navigate("/login");
  };

  const handleResend = () => {
    setCode(["", "", "", "", "", ""]);
    alert("Verification code resent to " + (email || "your email"));
  };

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-['Comfortaa'] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Keep your beautiful styles and orbs unchanged */}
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

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md bg-[#03040b]/80 backdrop-blur-2xl border border-[rgba(255,255,255,0.08)] rounded-3xl p-8 shadow-2xl"
      >
        <div className="text-center mb-6">
          <motion.span
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="px-4 py-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full text-xs font-bold text-[#818cf8] tracking-widest uppercase"
          >
            VERIFICATION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-3xl font-extrabold mt-4"
          >
            Enter Code
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-[#94a3b8] mt-2"
          >
            {email ? (
              <>We sent a 6‑digit code to <span className="text-white">{email}</span></>
            ) : (
              "Enter the verification code sent to your email."
            )}
          </motion.p>
        </div>

        <motion.div
          className="flex gap-3 justify-center mb-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        >
          {code.map((digit, i) => (
            <input
              key={i}
              id={`code-${i}`}
              type="text" maxLength="1"
              value={digit} onChange={(e) => handleChange(i, e.target.value)}
              className="w-12 h-14 text-center bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.08)] rounded-xl text-white text-2xl font-bold focus:border-[#818cf8] focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] outline-none transition"
            />
          ))}
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          onClick={handleVerify}
          className="w-full py-3.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition relative overflow-hidden shimmer cursor-pointer"
        >
          Verify & Complete Registration
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="text-center text-[#94a3b8] text-sm mt-4"
        >
          Didn't receive code?{" "}
          <span onClick={handleResend} className="text-[#818cf8] cursor-pointer link-underline">
            Resend
          </span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default VerificationCode;
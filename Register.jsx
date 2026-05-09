import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // <-- Import useNavigate

const Register = () => {
  const navigate = useNavigate(); // <-- Hook for navigation

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-['Comfortaa'] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Font + custom animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;500;600;700&display=swap');
        .gradient-text {
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .accent-gradient {
          background: linear-gradient(135deg, #818cf8, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        /* Button shimmer */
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
        /* Pulsing icon animation */
        @keyframes pulse-icon {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.2); opacity: 1; }
        }
        .pulse-icon {
          animation: pulse-icon 2s infinite;
        }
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
        <motion.div
          className="absolute top-[40%] left-[70%] w-[300px] h-[300px] bg-[#38bdf8] rounded-full opacity-10"
          style={{ filter: 'blur(100px)' }}
          animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <span className="px-6 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-full text-sm font-bold tracking-widest">
            <span className="text-white">Silent</span><span className="text-[#818cf8]">Support</span>
          </span>
        </motion.div>
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="text-6xl font-extrabold mb-2"
        >
          {"Begin Your Journey".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="gradient-text"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[#94a3b8] text-xl"
        >
          Choose the path that fits your needs
        </motion.p>
      </motion.div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row gap-8 max-w-5xl w-full">
        {/* Student Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 70 }}
          whileHover={{ y: -12, scale: 1.02 }}
          className="flex-1 p-[2px] rounded-3xl bg-gradient-to-b from-[#3b82f6]/30 to-transparent cursor-pointer"
        >
          <div className="h-full bg-[#03040b]/80 backdrop-blur-2xl rounded-3xl p-10 flex flex-col items-center text-center border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[rgba(129,140,248,0.5)] hover:shadow-[0_20px_40px_rgba(129,140,248,0.15)]">
            <motion.span
              className="px-4 py-1 bg-[rgba(255,255,255,0.03)] rounded-full text-xs font-bold text-[#94a3b8] mb-6"
              whileHover={{ scale: 1.05 }}
            >
              For Students
            </motion.span>
            <h3 className="text-3xl font-bold mb-4">Student Account</h3>
            <p className="text-[#94a3b8] mb-8 min-h-[56px] flex items-center">
              A private space to heal, connect, and grow without boundaries.
            </p>
            <ul className="space-y-4 text-left w-full mb-10">
              {["Complete Anonymity", "Smart Mood Analytics", "Peer Support Circles", "Professional Resources"].map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  className="flex items-center gap-3 cursor-default"
                >
                  <span className="text-[#818cf8] pulse-icon">✦</span> {item}
                </motion.li>
              ))}
            </ul>
            <motion.button
              onClick={() => navigate("/register/student")} // <-- Student registration route
              whileHover={{ scale: 1.05, letterSpacing: "1px" }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-full shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition relative overflow-hidden shimmer cursor-pointer"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>

        {/* Professional Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 70 }}
          whileHover={{ y: -12, scale: 1.02 }}
          className="flex-1 p-[2px] rounded-3xl bg-gradient-to-b from-[#a855f7]/30 to-transparent cursor-pointer"
        >
          <div className="h-full bg-[#03040b]/80 backdrop-blur-2xl rounded-3xl p-10 flex flex-col items-center text-center border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[rgba(168,85,247,0.5)] hover:shadow-[0_20px_40px_rgba(168,85,247,0.15)]">
            <motion.span
              className="px-4 py-1 bg-[rgba(255,255,255,0.03)] rounded-full text-xs font-bold text-[#94a3b8] mb-6"
              whileHover={{ scale: 1.05 }}
            >
              For Professionals
            </motion.span>
            <h3 className="text-3xl font-bold mb-4">Professional Account</h3>
            <p className="text-[#94a3b8] mb-8 min-h-[56px] flex items-center">
              Expand your clinical reach and provide specialized care to students.
            </p>
            <ul className="space-y-4 text-left w-full mb-10">
              {["Verified Practitioner Profile", "Integrated Appointment Suite", "Secure Clinical Consultations", "Practice Management Tools"].map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  className="flex items-center gap-3 cursor-default"
                >
                  <span className="text-[#c084fc] pulse-icon">✦</span> {item}
                </motion.li>
              ))}
            </ul>
            <motion.button
              onClick={() => navigate("/register/professional")} // <-- Professional registration route
              whileHover={{ scale: 1.05, letterSpacing: "1px" }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-gradient-to-r from-[#8b5cf6] to-[#6d28d9] text-white font-bold rounded-full shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition relative overflow-hidden shimmer cursor-pointer"
            >
              Join as Professional
            </motion.button>
          </div>
        </motion.div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 text-[#94a3b8] text-sm"
      >
        These resources are for educational and support purposes only.
      </motion.p>
    </div>
  );
};

export default Register;
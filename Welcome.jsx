import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-['Comfortaa'] flex items-center justify-center relative overflow-hidden">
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
      `}</style>

      {/* Floating orbs */}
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

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-10 p-8 max-w-4xl"
      >
        {/* Animated heading – staggered letters */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          className="text-6xl md:text-8xl font-bold leading-tight"
        >
          {"Welcome to".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="gradient-text inline-block"
              style={char === " " ? { width: "0.3em" } : {}}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
          <br />
          {"SilentSupport".split("").map((char, i) => (
            <motion.span
              key={i + "s"}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              className="bg-gradient-to-r from-[#818cf8] to-[#c084fc] bg-clip-text text-transparent inline-block"
              style={char === " " ? { width: "0.3em" } : {}}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-[#94a3b8] max-w-2xl mx-auto"
        >
          Your private sanctuary for mental wellness.<br />Anonymous. Safe. Supportive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/login")}
            className="px-10 py-4 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white font-bold rounded-full text-lg cursor-pointer relative overflow-hidden shimmer shadow-lg shadow-blue-500/20"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Welcome;
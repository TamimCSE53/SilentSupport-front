import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Home = () => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const navOpacity = useTransform(scrollYProgress, [0, 0.1], [0.4, 0.85]);

  return (
    <div className="min-h-screen bg-[#03040b] text-white font-['Comfortaa'] overflow-x-hidden">
      {/* Font import + custom animations */}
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
        /* animated border glow */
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
        }
        .glow-border:hover::before {
          opacity: 1;
        }
        @keyframes borderGlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        /* pulse animation for crisis button */
        .pulse-btn {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.4); }
          70% { box-shadow: 0 0 0 15px rgba(255,255,255,0); }
          100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
        }
        /* shimmer for buttons */
        .shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transform: skewX(-20deg);
          animation: shimmer 3s infinite;
        }
        @keyframes shimmer {
          0% { left: -100%; }
          30% { left: 150%; }
          100% { left: 150%; }
        }
        /* Navbar link hover – white bold underline with glow */
        .nav-link {
          position: relative;
        }
        .nav-link::after {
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
        .nav-link:hover::after {
          width: 100%;
        }
        .footer-link {
          transition: all 0.25s ease;
        }
        .footer-link:hover {
          transform: translateX(5px);
          color: #fff;
        }
      `}</style>

      {/* Animated background orbs */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div
          className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] bg-[#818cf8] rounded-full opacity-10"
          style={{ filter: 'blur(130px)' }}
          animate={{ x: [0, 40, 0], y: [0, 20, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[60%] right-[-15%] w-[450px] h-[450px] bg-[#a855f7] rounded-full opacity-10"
          style={{ filter: 'blur(120px)' }}
          animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
        <motion.div
          className="absolute bottom-[-20%] left-[-5%] w-[550px] h-[550px] bg-[#38bdf8] rounded-full opacity-10"
          style={{ filter: 'blur(140px)' }}
          animate={{ x: [0, 60, 0], y: [0, -15, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[40%] right-[30%] w-[250px] h-[250px] bg-[#c084fc] rounded-full opacity-10"
          style={{ filter: 'blur(100px)' }}
          animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.25, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        />
      </div>

      {/* Navbar */}
      <motion.nav
        style={{ backgroundColor: `rgba(3,4,11,${navOpacity})` }}
        className="sticky top-0 z-50 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold"
          >
            Silent<span className="text-[#818cf8] font-light">Support</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex gap-6 items-center text-sm font-medium"
          >
            {["Home", "Features", "Resources", "About"].map((item) => (
              <button
                key={item}
                className="text-[#94a3b8] hover:text-white transition nav-link cursor-pointer"
              >
                {item}
              </button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-white text-black font-semibold rounded-full cursor-pointer relative overflow-hidden shimmer"
            >
              Get Started
            </motion.button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="pt-32 pb-24 text-center relative overflow-hidden">
        <motion.div style={{ y: heroY }} className="space-y-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-5 py-1.5 bg-[#818cf8]/10 border border-[#818cf8]/30 rounded-full text-[#818cf8] text-sm font-semibold backdrop-blur-sm">
              ✨ Secure Student Sanctuary
            </span>
          </motion.div>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="text-7xl md:text-8xl font-bold leading-tight"
          >
            {"You Are".split("").map((char, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
                className="gradient-text"
              >
                {char}
              </motion.span>
            ))}{" "}
            {"Not Alone".split("").map((char, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
                className="accent-gradient"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-[#94a3b8] max-w-2xl mx-auto leading-relaxed"
          >
            A safe, anonymous space for students to share feelings, support each other, and access mental health resources without judgment.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(129,140,248,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black font-bold rounded-full cursor-pointer relative overflow-hidden shimmer"
            >
              Share Your Feelings
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, borderColor: "rgba(129,140,248,0.5)", color: "#fff" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-[rgba(255,255,255,0.2)] rounded-full font-semibold text-[#94a3b8] cursor-pointer transition"
            >
              Explore Community
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Bento Features */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 gradient-text">Why SilentSupport</h2>
          <p className="text-[#94a3b8] text-lg">A comprehensive system designed for student well-being.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { colSpan: 2, icon: "🛡️", title: "Complete Anonymity", desc: "Share freely without revealing your identity. Identity shielding with auto-generated pseudonyms." },
            { icon: "💬", title: "Supportive Community", desc: "Connect with understanding peers in moderated, safe spaces." },
            { icon: "👤", title: "Professional Help", desc: "Access licensed therapists who specialise in student mental health." },
            { colSpan: 2, icon: "❤️", title: "Mental Health Resources", desc: "Curated articles, self‑care toolkits, and emergency helplines." },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative ${card.colSpan ? 'md:col-span-2' : ''} p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-3xl backdrop-blur-md glow-border cursor-pointer`}
            >
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
              <p className="text-[#94a3b8] leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Crisis Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-10 bg-gradient-to-r from-red-900/90 to-red-800/80 border border-red-500/20"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/10 to-transparent"
            animate={{ x: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ filter: 'blur(20px)' }}
          />
          <div className="relative flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-3xl font-extrabold mb-2">📞 In Crisis? Get Help Now</h3>
              <p className="text-red-200">If you're experiencing a mental health emergency, please reach out immediately.</p>
            </div>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pulse-btn px-8 py-4 bg-white text-red-900 font-bold rounded-full cursor-pointer"
              >
                National Crisis Hotline: 988
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white/30 rounded-full font-semibold text-white cursor-pointer transition"
              >
                Find Help Near You
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.06)] py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xl font-bold mb-3">Silent<span className="text-[#818cf8] font-light">Support</span></div>
            <p className="text-[#94a3b8] text-sm">Anonymous mental health support for students.</p>
          </motion.div>
          {["About", "Resources", "Contact"].map((heading, idx) => (
            <motion.div
              key={heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h4 className="font-bold text-sm text-[#94a3b8] mb-3">{heading}</h4>
              <ul className="space-y-2 text-[#94a3b8] text-sm">
                {heading === "About" && (
                  <>
                    <li className="footer-link cursor-pointer">Our Mission</li>
                    <li className="footer-link cursor-pointer">Privacy Policy</li>
                    <li className="footer-link cursor-pointer">Terms of Service</li>
                  </>
                )}
                {heading === "Resources" && (
                  <>
                    <li className="footer-link cursor-pointer">Mental Health Resources</li>
                    <li className="footer-link cursor-pointer">Crisis Support</li>
                    <li className="footer-link cursor-pointer">FAQ</li>
                  </>
                )}
                {heading === "Contact" && (
                  <>
                    <li className="hover:text-white cursor-pointer transition">support@silentsupport.com</li>
                    <li className="text-red-400 hover:text-red-300 cursor-pointer footer-link">
                      🚩 Report Abuse
                    </li>
                  </>
                )}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="text-center text-[#94a3b8] text-xs mt-10">
          © 2026 SilentSupport. All rights reserved. This platform is not a replacement for professional therapy.
        </div>
      </footer>
    </div>
  );
};

export default Home;